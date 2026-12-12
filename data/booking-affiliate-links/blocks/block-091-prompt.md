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

## Batch 091 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. 1870 - Bed & Breakfast
- **id:** `6bba1d66-adf3-45e3-b1d9-d62caa293d89`
- **source:** onboarding
- **slug:** `1870-bed-breakfast-arpino`
- **città:** Arpino
- **indirizzo:** SP144, 21, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/1870-bed-breakfast-arpino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1846413588664913891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/1870-bed-breakfast-arpino.it.html

### 2. Agriturismo La Pietra
- **id:** `bc67b06f-d2ae-40fd-b4f6-f7e4eb48206d`
- **source:** onboarding
- **slug:** `agriturismo-la-pietra-arpino`
- **città:** Arpino
- **indirizzo:** SP167, 36, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-pietra-arpino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3760592382638179158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-pietra-arpino.it.html

### 3. Agriturismo La Staccionata
- **id:** `fe1708ea-51cd-4928-9f32-7376d06de939`
- **source:** onboarding
- **slug:** `agriturismo-la-staccionata-arpino`
- **città:** Arpino
- **indirizzo:** Via Selvelle, 14, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-staccionata-arpino
- **sito:** https://www.agriturismolastaccionata.it/
- **Google Maps:** https://maps.google.com/?cid=3719187742876236090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-staccionata-arpino.it.html

### 4. Agriturismo La Torretta
- **id:** `569ead3b-7601-4dc2-add1-8f3b62391148`
- **source:** onboarding
- **slug:** `agriturismo-la-torretta-arpino`
- **città:** Arpino
- **indirizzo:** Via Fornariello, 1, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-torretta-arpino
- **sito:** http://www.agriturismotorretta.eu/
- **Google Maps:** https://maps.google.com/?cid=6694023492717538491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-torretta-arpino.it.html

### 5. Agriturismo Le Faeta
- **id:** `7ff72c0b-828f-4e65-bdfa-58fa53f2ec5c`
- **source:** onboarding
- **slug:** `agriturismo-le-faeta-arpino`
- **città:** Arpino
- **indirizzo:** Via Vitillo Snc, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-faeta-arpino
- **sito:** http://www.lefaeta.it/
- **Google Maps:** https://maps.google.com/?cid=6641801474176106206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-faeta-arpino.it.html

### 6. Agriturismo Tre Casali
- **id:** `dc686d82-6766-4d48-99f8-e6a0640dcfc9`
- **source:** onboarding
- **slug:** `agriturismo-tre-casali-arpino`
- **città:** Arpino
- **indirizzo:** Contrada Vagni, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tre-casali-arpino
- **sito:** http://www.agricolatrecasali.it/
- **Google Maps:** https://maps.google.com/?cid=11531788829238099033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tre-casali-arpino.it.html

### 7. Agriturismo Valle Reale
- **id:** `e434d654-6169-4477-a378-6cf743f9d049`
- **source:** onboarding
- **slug:** `agriturismo-valle-reale-arpino`
- **città:** Arpino
- **indirizzo:** Via Montenero, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-valle-reale-arpino
- **sito:** http://www.agriturismovallereale.com/
- **Google Maps:** https://maps.google.com/?cid=12323891658116659491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-valle-reale-arpino.it.html

### 8. B&B Il Caùto
- **id:** `bcc725da-1ea6-46b3-967e-fc9d7b4de759`
- **source:** onboarding
- **slug:** `b-b-il-cauto-arpino`
- **città:** Arpino
- **indirizzo:** Via Caio Mario, 43, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cauto-arpino
- **sito:** http://bbilcauto.co/
- **Google Maps:** https://maps.google.com/?cid=7618674372264440214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cauto-arpino.it.html

### 9. B&B la Madonnina
- **id:** `acb279dc-08b9-440b-953a-61892744b31b`
- **source:** onboarding
- **slug:** `b-b-la-madonnina-arpino`
- **città:** Arpino
- **indirizzo:** Via Vano Scaffa, 2, 03033, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-madonnina-arpino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9245030963862278601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-madonnina-arpino.it.html

### 10. Bartolomè
- **id:** `f2e2ddd5-f0d7-4d79-b2c5-59c6c970620d`
- **source:** onboarding
- **slug:** `bartolome-arpino`
- **città:** Arpino
- **indirizzo:** Via Collebianco, 10, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bartolome-arpino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=271468408080497194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bartolome-arpino.it.html

### 11. Bed & Breakfast Sotto la Torre
- **id:** `6a1ae592-a04b-468f-83b1-ab6d2d6ad9b4`
- **source:** onboarding
- **slug:** `bed-breakfast-sotto-la-torre-arpino`
- **città:** Arpino
- **indirizzo:** Via Madonnella, 7, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-sotto-la-torre-arpino
- **sito:** http://sotto-la-torre.italia-centro.it/
- **Google Maps:** https://maps.google.com/?cid=4630745420304428261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-sotto-la-torre-arpino.it.html

### 12. Casa Vicolo Parco Arpino
- **id:** `610466e5-d80d-46eb-ac54-6a63a91e3a19`
- **source:** onboarding
- **slug:** `casa-vicolo-parco-arpino-arpino`
- **città:** Arpino
- **indirizzo:** Via Capitano Federico Ciccodicola, 18, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vicolo-parco-arpino-arpino
- **sito:** http://booking.com/hotel/it/casa-vicolo-parco.it.html?label=casa-vicolo-parco-tLp6TiAHF_S9Qss*R*zxdgS726689496401%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-2387709994796%3Alp1008736%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YXdX6HrtnYy-Ml68sH-ljtU&sid=2d89df7ef1664b85b6cc4da5a30afd2f&gclid=Cj0KCQiA18DMBhDeARIsABtYwT3lRcHGnVBbuDT1HNIpwVS3SGN91eQLkClh_u6v7KVUavjpgSMIitQaAkY1EALw_wcB&aid=311984&ucfs=1&arphpl=1&checkin=2026-07-16&checkout=2026-07-19&dest_id=-110725&dest_type=city&group_adults=2&req_adults=2&no_rooms=1&group_children=2&req_children=2&age=0&req_age=0&age=0&req_age=0&hpos=1&hapos=1&sr_order=popularity&srpvid=ac1749dcb9100668&srepoch=1771065028&all_sr_blocks=1285677901_401503807_2_0_0_826789&highlighted_blocks=1285677901_401503807_2_0_0_826789&matching_block_id=1285677901_401503807_2_0_0_826789&sr_pri_blocks=1285677901_401503807_2_0_0_826789_27010&from=searchresults
- **Google Maps:** https://maps.google.com/?cid=2539430796649611460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vicolo-parco-arpino-arpino.it.html

### 13. Hotel Il Cavalier D'Arpino
- **id:** `dd4b4a0b-29de-4df7-b2a8-47127aa7f73a`
- **source:** onboarding
- **slug:** `hotel-il-cavalier-d-arpino-arpino`
- **città:** Arpino
- **indirizzo:** Via Vittoria Colonna, 21, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-cavalier-d-arpino-arpino
- **sito:** https://www.cavalierdarpino.it/
- **Google Maps:** https://maps.google.com/?cid=15539478325210152087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-cavalier-d-arpino-arpino.it.html

### 14. I Giardini Dell'Acropoli
- **id:** `a9892aa1-53f2-46ac-b91e-bcb392ca8da7`
- **source:** onboarding
- **slug:** `i-giardini-dell-acropoli-arpino`
- **città:** Arpino
- **indirizzo:** 03033, Via Civitavecchia, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-giardini-dell-acropoli-arpino
- **sito:** http://www.igiardinidellacropoli.it/
- **Google Maps:** https://maps.google.com/?cid=10176876066326777260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-giardini-dell-acropoli-arpino.it.html

### 15. Il casale della regina
- **id:** `256de739-32fa-4246-a6d5-21ae2dfec900`
- **source:** onboarding
- **slug:** `il-casale-della-regina-arpino`
- **città:** Arpino
- **indirizzo:** Via Abate I. Rea, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-della-regina-arpino
- **sito:** http://www.ilcasaledellaregina.it/
- **Google Maps:** https://maps.google.com/?cid=4412004166718318160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-della-regina-arpino.it.html

### 16. Il Ciclope - CountryHotel & Restaurant
- **id:** `c63efc6e-c67a-4a71-a56c-5d6206f9038e`
- **source:** onboarding
- **slug:** `il-ciclope-countryhotel-restaurant-arpino`
- **città:** Arpino
- **indirizzo:** Via S. Francesco, 23, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-ciclope-countryhotel-restaurant-arpino
- **sito:** https://www.facebook.com/il.ciclope.arpino/
- **Google Maps:** https://maps.google.com/?cid=4004446658566592134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-ciclope-countryhotel-restaurant-arpino.it.html

### 17. Il Laureto Srl Societa' Agricola
- **id:** `59a2c2ec-b6df-4928-aa40-92397e012f71`
- **source:** onboarding
- **slug:** `il-laureto-srl-societa-agricola-arpino`
- **città:** Arpino
- **indirizzo:** 03033 Colle Carino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-laureto-srl-societa-agricola-arpino
- **sito:** http://www.illaureto.it/
- **Google Maps:** https://maps.google.com/?cid=16942863900554877322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-laureto-srl-societa-agricola-arpino.it.html

### 18. La Suite di Arpino
- **id:** `19f3d358-d34c-4f0a-8425-6eb843f181ef`
- **source:** onboarding
- **slug:** `la-suite-di-arpino-arpino`
- **città:** Arpino
- **indirizzo:** Via Marco Agrippa, 24, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-suite-di-arpino-arpino
- **sito:** https://www.lasuitediarpino.it/
- **Google Maps:** https://maps.google.com/?cid=16249869677091210647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-suite-di-arpino-arpino.it.html

### 19. Marco Tullio Cicerone
- **id:** `bca1f37b-e440-4881-9c6e-9d99f3da901e`
- **source:** onboarding
- **slug:** `marco-tullio-cicerone-arpino`
- **città:** Arpino
- **indirizzo:** Piazza Municipio, 7, 03033 piano secondo FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marco-tullio-cicerone-arpino
- **sito:** https://www.bnbcicerone.it/99-b-b-cicerone/148-il-b-b-marco-tullio-cicerone.html
- **Google Maps:** https://maps.google.com/?cid=917586884322733163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marco-tullio-cicerone-arpino.it.html

### 20. Tenuta La Fagiana
- **id:** `926479f0-cb04-4772-890e-63ed2fedf4d3`
- **source:** onboarding
- **slug:** `tenuta-la-fagiana-arpino`
- **città:** Arpino
- **indirizzo:** Contrada Vagni, 64, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-la-fagiana-arpino
- **sito:** http://www.tenutalafagiana.com/
- **Google Maps:** https://maps.google.com/?cid=3381129800760013659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-la-fagiana-arpino.it.html

### 21. Tirotarico Agriturismo
- **id:** `220ca282-3b75-470d-a6d4-2e8d56e80219`
- **source:** onboarding
- **slug:** `tirotarico-agriturismo-arpino`
- **città:** Arpino
- **indirizzo:** Via Bartolone, 5, 03033 Arpino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tirotarico-agriturismo-arpino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4725553997857804899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tirotarico-agriturismo-arpino.it.html

### 22. Agriturismo Franciscus di Bressanin Fiammetta
- **id:** `72e75403-5f3a-4ebd-a53e-1bb453452945`
- **source:** onboarding
- **slug:** `agriturismo-franciscus-di-bressanin-fiammetta-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Valleselle, 16, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-franciscus-di-bressanin-fiammetta-arqu-petrarca
- **sito:** https://agriturismo-franciscus-di-bressanin-fiammetta.vederelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=12658843966733523852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-franciscus-di-bressanin-fiammetta-arqu-petrarca.it.html

### 23. Albergo Villa del Poeta - Ristorante Il Canzoniere
- **id:** `8ad22ff1-04a2-4b17-befb-68fad249bcc2`
- **source:** onboarding
- **slug:** `albergo-villa-del-poeta-ristorante-il-canzoniere-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Zane, 5, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-del-poeta-ristorante-il-canzoniere-arqu-petrarca
- **sito:** https://www.hotelvilladelpoeta.com/
- **Google Maps:** https://maps.google.com/?cid=1481554445149878460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-del-poeta-ristorante-il-canzoniere-arqu-petrarca.it.html

### 24. Alloggio Franciscus
- **id:** `fb93aa8b-3c0d-42e7-9b9b-2c503e637021`
- **source:** onboarding
- **slug:** `alloggio-franciscus-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Valleselle, 20, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-franciscus-arqu-petrarca
- **sito:** https://www.alloggiofranciscus.it/
- **Google Maps:** https://maps.google.com/?cid=5269053332372994246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-franciscus-arqu-petrarca.it.html

### 25. B&B Al Borgo
- **id:** `5b0c5d2d-a66b-48ef-bc63-7be3a14d8595`
- **source:** onboarding
- **slug:** `b-b-al-borgo-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Ventolone, 4, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-borgo-arqu-petrarca
- **sito:** http://www.alborgodiarqua.it/
- **Google Maps:** https://maps.google.com/?cid=7374818383940941233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-borgo-arqu-petrarca.it.html

### 26. B&B Chez Vivì
- **id:** `2e881c77-3185-490a-b158-8d09c2632f6b`
- **source:** onboarding
- **slug:** `b-b-chez-vivi-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Palazzina, 28, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-chez-vivi-arqu-petrarca
- **sito:** http://www.chezvivi.it/
- **Google Maps:** https://maps.google.com/?cid=15892289614810168440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-chez-vivi-arqu-petrarca.it.html

### 27. B&B e Centro Naturalistico Ambientale La finestra sui colli
- **id:** `a40f29a2-c4e7-4670-86c5-124e972aa9f1`
- **source:** onboarding
- **slug:** `b-b-e-centro-naturalistico-ambientale-la-finestr-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Benavides, 16, 35030 Valle San Giorgio PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-e-centro-naturalistico-ambientale-la-finestr-arqu-petrarca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13027300283634394324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-e-centro-naturalistico-ambientale-la-finestr-arqu-petrarca.it.html

### 28. domus rosarum
- **id:** `ee8d1db8-a8f7-4194-bc78-f312f5064aac`
- **source:** onboarding
- **slug:** `domus-rosarum-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Mandonego, 9, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-rosarum-arqu-petrarca
- **sito:** http://www.domusrosarum.com/
- **Google Maps:** https://maps.google.com/?cid=16065947173052170188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-rosarum-arqu-petrarca.it.html

### 29. Holiday house Petrarca
- **id:** `86ac3542-29c9-4b06-ac8e-7ae09437cf8a`
- **source:** onboarding
- **slug:** `holiday-house-petrarca-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Fontanelle, 19, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-house-petrarca-arqu-petrarca
- **sito:** http://www.hhpetrarca.com/
- **Google Maps:** https://maps.google.com/?cid=14157056035711153886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-house-petrarca-arqu-petrarca.it.html

### 30. i grilli
- **id:** `97bf75e6-f2f2-467c-957a-80ac9a87ecb0`
- **source:** onboarding
- **slug:** `i-grilli-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Tormene, 13, 35030 Valle San Giorgio PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-grilli-arqu-petrarca
- **sito:** http://www.igrillibnb.com/
- **Google Maps:** https://maps.google.com/?cid=1760416647290041858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-grilli-arqu-petrarca.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
