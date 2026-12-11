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

## Batch 484 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Four Seasons Hotel New York Downtown
- **id:** `49a9a73a-53b6-4638-83df-098638436dca`
- **source:** onboarding
- **slug:** `four-seasons-hotel-new-york-downtown-new-york`
- **città:** New York
- **indirizzo:** 27 Barclay St, New York, NY 10007
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/four-seasons-hotel-new-york-downtown-new-york
- **sito:** https://www.fourseasons.com/newyorkdowntown/?utm_source=google&utm_medium=organicsearch&utm_campaign=tor-nyd-hre-mid-seo-na&utm_content=na-na&utm_term=na
- **Google Maps:** https://maps.google.com/?cid=1384816091509471906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/four-seasons-hotel-new-york-downtown-new-york.it.html

### 2. Hampton Inn Manhattan/Times Square Central
- **id:** `6ae86940-c506-4701-ac11-90261447ce03`
- **source:** onboarding
- **slug:** `hampton-inn-manhattan-times-square-central-new-york`
- **città:** New York
- **indirizzo:** 220 W 41st St, New York, NY 10036
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hampton-inn-manhattan-times-square-central-new-york
- **sito:** https://www.hilton.com/en/hotels/nycffhx-hampton-manhattan-times-square-central/?SEO_id=GMB-AMER-HX-NYCFFHX&y_source=1_MjQ0MjgxOS03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D
- **Google Maps:** https://maps.google.com/?cid=8009031332437843121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hampton-inn-manhattan-times-square-central-new-york.it.html

### 3. Hilton Club The Central at 5th New York
- **id:** `08e9fa74-7594-462a-a01f-dca53a723016`
- **source:** onboarding
- **slug:** `hilton-club-the-central-at-5th-new-york`
- **città:** New York
- **indirizzo:** 12 E 48th St, New York, NY 10017
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hilton-club-the-central-at-5th-new-york
- **sito:** https://www.hilton.com/en/hotels/nyckpgv-hilton-club-the-central-at-5th-new-york/?SEO_id=GMB-AMER-HH-NYCKPGV&y_source=1_MjUwNjU2MjAtNzE1LWxvY2F0aW9uLndlYnNpdGU%3D
- **Google Maps:** https://maps.google.com/?cid=6009511992682092001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hilton-club-the-central-at-5th-new-york.it.html

### 4. Hilton Garden Inn New York/Central Park South-Midtown West
- **id:** `8a4e7934-376a-466b-a9c9-a32fd1081830`
- **source:** onboarding
- **slug:** `hilton-garden-inn-new-york-central-park-south-mi-new-york`
- **città:** New York
- **indirizzo:** 237 W 54th St, New York, NY 10019
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hilton-garden-inn-new-york-central-park-south-mi-new-york
- **sito:** https://www.hilton.com/en/hotels/nycwfgi-hilton-garden-inn-new-york-central-park-south-midtown-west/?SEO_id=GMB-AMER-GI-NYCWFGI&y_source=1_MjA4MzIzMC03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D
- **Google Maps:** https://maps.google.com/?cid=5926982256421634218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hilton-garden-inn-new-york-central-park-south-mi-new-york.it.html

### 5. Hotel Riu Plaza New York Times Square
- **id:** `4dc666f8-a6ce-4ab1-865f-b2e4b7cbfe69`
- **source:** onboarding
- **slug:** `hotel-riu-plaza-new-york-times-square-new-york`
- **città:** New York
- **indirizzo:** 305 W 46th St, New York, NY 10036
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riu-plaza-new-york-times-square-new-york
- **sito:** https://www.riu.com/en/hotel/united-states/new-york/hotel-riu-plaza-new-york-times-square?utm_source=google&utm_medium=organic&utm_campaign=my_business&utm_content=ZNY
- **Google Maps:** https://maps.google.com/?cid=5919815518547091901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riu-plaza-new-york-times-square-new-york.it.html

### 6. Mandarin Oriental, New York
- **id:** `053dede0-2b03-4912-98a0-7b4f6bc305ff`
- **source:** onboarding
- **slug:** `mandarin-oriental-new-york`
- **città:** New York
- **indirizzo:** 80 Columbus Cir, New York, NY 10023
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mandarin-oriental-new-york
- **sito:** https://www.mandarinoriental.com/en/new-york/manhattan?src=loc.yext.monyc.ggl
- **Google Maps:** https://maps.google.com/?cid=5841111280168001181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mandarin-oriental-new-york.it.html

### 7. Paramount Times Square - A Generator Hotel
- **id:** `0a48e6e4-766b-45ec-8526-9fc16b7bf8e8`
- **source:** onboarding
- **slug:** `paramount-times-square-a-generator-hotel-new-york`
- **città:** New York
- **indirizzo:** 235 W 46th St, New York, NY 10036
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paramount-times-square-a-generator-hotel-new-york
- **sito:** https://staygenerator.com/hotels/new-york/paramount-times-square?utm_source=google-my-business&utm_medium=organic&utm_campaign=paramount
- **Google Maps:** https://maps.google.com/?cid=12580364935918096537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paramount-times-square-a-generator-hotel-new-york.it.html

### 8. Park Central Hotel New York
- **id:** `a1f24fe8-62f6-4637-8211-1e86dd9417b0`
- **source:** onboarding
- **slug:** `park-central-hotel-new-york`
- **città:** New York
- **indirizzo:** 870 7th Ave, New York, NY 10019
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-central-hotel-new-york
- **sito:** https://www.parkcentralny.com/?utm_source=google&utm_medium=organic&utm_campaign=googlelisting&utm_id=gmb
- **Google Maps:** https://maps.google.com/?cid=17386443200226254877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-central-hotel-new-york.it.html

### 9. Pestana Park Avenue
- **id:** `6ecd313e-998a-4651-870a-5793627d642f`
- **source:** onboarding
- **slug:** `pestana-park-avenue-new-york`
- **città:** New York
- **indirizzo:** Class B, 23 E 39th St, New York, NY 10016
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pestana-park-avenue-new-york
- **sito:** https://www.pestana.com/en/hotel/pestana-park-avenue?utm_source=google-my-business&utm_medium=organicsearch&utm_campaign=pestana-park-avenue-partoo
- **Google Maps:** https://maps.google.com/?cid=7485320874357525501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pestana-park-avenue-new-york.it.html

### 10. PUBLIC Hotel
- **id:** `14ecc0bf-67ec-4fea-9937-062c0fab1e09`
- **source:** onboarding
- **slug:** `public-hotel-new-york`
- **città:** New York
- **indirizzo:** 215 Chrystie St, New York, NY 10002
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/public-hotel-new-york
- **sito:** http://publichotels.com/newyork/?y_source=1_MjA1MTM1Mjg0OC03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D
- **Google Maps:** https://maps.google.com/?cid=11260625370875170492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/public-hotel-new-york.it.html

### 11. Sanctuary Hotel New York
- **id:** `08af5806-4b60-41d1-8f58-6739714ea172`
- **source:** onboarding
- **slug:** `sanctuary-hotel-new-york`
- **città:** New York
- **indirizzo:** 132 W 47th St, New York, NY 10036
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sanctuary-hotel-new-york
- **sito:** http://www.sanctuaryhotelnyc.com/?utm_source=google&utm_medium=organic&utm_campaign=business_listing
- **Google Maps:** https://maps.google.com/?cid=11677463203232569769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sanctuary-hotel-new-york.it.html

### 12. The Dominick
- **id:** `26e158fb-7eba-4d75-910f-988b300f9fc5`
- **source:** onboarding
- **slug:** `the-dominick-new-york`
- **città:** New York
- **indirizzo:** 246 Spring St, New York, NY 10013
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-dominick-new-york
- **sito:** https://thedominickhotel.com/?utm_source=google&utm_medium=organic&utm_campaign=business-listing
- **Google Maps:** https://maps.google.com/?cid=2428839425694855087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-dominick-new-york.it.html

### 13. The Greenwich Hotel
- **id:** `e4f59349-e4cb-4cd9-bd10-6f3bbc5c55a6`
- **source:** onboarding
- **slug:** `the-greenwich-hotel-new-york`
- **città:** New York
- **indirizzo:** 377 Greenwich St, New York, NY 10013
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-greenwich-hotel-new-york
- **sito:** http://www.thegreenwichhotel.com/
- **Google Maps:** https://maps.google.com/?cid=11574944450218470077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-greenwich-hotel-new-york.it.html

### 14. The High Line Hotel
- **id:** `3589684a-9144-4e6b-b7b5-79bfad5861bb`
- **source:** onboarding
- **slug:** `the-high-line-hotel-new-york`
- **città:** New York
- **indirizzo:** 180 10th Ave, New York, NY 10011
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-high-line-hotel-new-york
- **sito:** http://www.thehighlinehotel.com/
- **Google Maps:** https://maps.google.com/?cid=15382752036909463580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-high-line-hotel-new-york.it.html

### 15. The Ludlow Hotel
- **id:** `45716616-ca9b-4af2-8b2b-41f4fb4a5dab`
- **source:** onboarding
- **slug:** `the-ludlow-hotel-new-york`
- **città:** New York
- **indirizzo:** 180 Ludlow St, New York, NY 10002
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-ludlow-hotel-new-york
- **sito:** http://ludlowhotel.com/
- **Google Maps:** https://maps.google.com/?cid=12149241112637808324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-ludlow-hotel-new-york.it.html

### 16. The Manhattan at Times Square Hotel
- **id:** `ae24c777-3137-420b-b630-3e51fa06996b`
- **source:** onboarding
- **slug:** `the-manhattan-at-times-square-hotel-new-york`
- **città:** New York
- **indirizzo:** 790 7th Ave, New York, NY 10019
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-manhattan-at-times-square-hotel-new-york
- **sito:** https://www.ihg.com/spnd/hotels/us/en/new-york/nycat/hoteldetail
- **Google Maps:** https://maps.google.com/?cid=16204309452407439394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-manhattan-at-times-square-hotel-new-york.it.html

### 17. The Mark Hotel
- **id:** `b3ee5a78-528c-4f35-a2d8-784199ed74eb`
- **source:** onboarding
- **slug:** `the-mark-hotel-new-york`
- **città:** New York
- **indirizzo:** 25 E 77th St, New York, NY 10075
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-mark-hotel-new-york
- **sito:** https://www.themarkhotel.com/?utm_source=gmb&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=3483669364664129691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-mark-hotel-new-york.it.html

### 18. The Mercer
- **id:** `257277b7-5a03-4cf0-ad55-ed8a7708b8ea`
- **source:** onboarding
- **slug:** `the-mercer-new-york`
- **città:** New York
- **indirizzo:** 147 Mercer St, New York, NY 10012
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-mercer-new-york
- **sito:** http://mercerhotel.com/
- **Google Maps:** https://maps.google.com/?cid=9211680510987154676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-mercer-new-york.it.html

### 19. The Moore
- **id:** `75577ffb-8674-4f82-81b3-f1e7d2abbe67`
- **source:** onboarding
- **slug:** `the-moore-new-york`
- **città:** New York
- **indirizzo:** 300 W 22nd St, New York, NY 10011
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-moore-new-york
- **sito:** https://www.themoorenyc.com/
- **Google Maps:** https://maps.google.com/?cid=3456477916339289348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-moore-new-york.it.html

### 20. The New York EDITION
- **id:** `99b950fa-fee0-4aa9-9efd-e32e0fe2f651`
- **source:** onboarding
- **slug:** `the-new-york-edition-new-york`
- **città:** New York
- **indirizzo:** 5 Madison Ave, New York, NY 10010
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-new-york-edition-new-york
- **sito:** https://www.marriott.com/en-us/hotels/nyceb-the-new-york-edition/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=10256680722989909646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-new-york-edition-new-york.it.html

### 21. The Pierre, A Taj Hotel, New York
- **id:** `133bb5ec-a3ff-4c2d-bb79-c005253a2330`
- **source:** onboarding
- **slug:** `the-pierre-a-taj-hotel-new-york`
- **città:** New York
- **indirizzo:** 2 E 61st St, New York, NY 10065
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-pierre-a-taj-hotel-new-york
- **sito:** https://www.thepierreny.com/?utm_source=google&utm_medium=organic&utm_campaign=local-listing
- **Google Maps:** https://maps.google.com/?cid=3932889585596129255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-pierre-a-taj-hotel-new-york.it.html

### 22. The Plaza
- **id:** `868c3343-f046-4865-a63b-b44574bd437f`
- **source:** onboarding
- **slug:** `the-plaza-new-york`
- **città:** New York
- **indirizzo:** 768 5th Ave, New York, NY 10019
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-plaza-new-york
- **sito:** https://www.theplazany.com/?goto=fiche_hotel&code_hotel=A568&merchantid=seo-maps-US-A568&sourceid=aw-cen&utm_medium=seo+maps&utm_source=google+Maps&utm_campaign=seo+maps&y_source=1_MTIzNjE0MDYtNzE1LWxvY2F0aW9uLndlYnNpdGU=
- **Google Maps:** https://maps.google.com/?cid=7059016589280555933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-plaza-new-york.it.html

### 23. The Surrey, A Corinthia Hotel
- **id:** `86b8925c-3542-4717-b26a-eb2a1c1af9fd`
- **source:** onboarding
- **slug:** `the-surrey-a-corinthia-hotel-new-york`
- **città:** New York
- **indirizzo:** 20 E 76th St, New York, NY 10021
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-surrey-a-corinthia-hotel-new-york
- **sito:** https://www.corinthia.com/en-gb/the-surrey/
- **Google Maps:** https://maps.google.com/?cid=14278333796994984019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-surrey-a-corinthia-hotel-new-york.it.html

### 24. The Wallace
- **id:** `a711b835-0b0e-4531-9005-d152cca5d909`
- **source:** onboarding
- **slug:** `the-wallace-new-york`
- **città:** New York
- **indirizzo:** 242 W 76th St, New York, NY 10023
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-wallace-new-york
- **sito:** https://thewallace.com/?utm_source=google&utm_medium=Local+Search&utm_campaign=Google+My+Business
- **Google Maps:** https://maps.google.com/?cid=3580173611334714656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-wallace-new-york.it.html

### 25. The Westin New York at Times Square
- **id:** `875b5181-72f8-4ccc-adfa-7cc3ecb48139`
- **source:** onboarding
- **slug:** `the-westin-new-york-at-times-square-new-york`
- **città:** New York
- **indirizzo:** 270 W 43rd St, New York, NY 10036
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-westin-new-york-at-times-square-new-york
- **sito:** https://www.marriott.com/en-us/hotels/nycsw-the-westin-new-york-at-times-square/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=17248119256427218342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-westin-new-york-at-times-square-new-york.it.html

### 26. Thompson Central Park New York, by Hyatt
- **id:** `fb401ae3-678a-4877-86df-4744efed427c`
- **source:** onboarding
- **slug:** `thompson-central-park-new-york-by-hyatt-new-york`
- **città:** New York
- **indirizzo:** 119 W 56th St, New York, NY 10019
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/thompson-central-park-new-york-by-hyatt-new-york
- **sito:** https://www.hyatt.com/thompson-hotels/en-US/lgatp-thompson-central-park-new-york?src=corp_lclb_google_seo_lgatp&utm_source=google&utm_medium=organic&utm_campaign=lmr
- **Google Maps:** https://maps.google.com/?cid=93345974180140651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/thompson-central-park-new-york-by-hyatt-new-york.it.html

### 27. Warwick New York
- **id:** `98d9c1ce-5dfb-42d3-ae5e-06656f9c1aa4`
- **source:** onboarding
- **slug:** `warwick-new-york`
- **città:** New York
- **indirizzo:** 65 W 54th St, New York, NY 10019
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/warwick-new-york
- **sito:** https://www.warwickhotels.com/warwick-new-york/?utm_source=google&utm_medium=local&utm_campaign=seo
- **Google Maps:** https://maps.google.com/?cid=2855031398107146824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/warwick-new-york.it.html

### 28. Westhouse Hotel New York
- **id:** `36e36322-8a6c-4785-9275-1553b4c25f5e`
- **source:** onboarding
- **slug:** `westhouse-hotel-new-york`
- **città:** New York
- **indirizzo:** 201 W 55th St, New York, NY 10019
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/westhouse-hotel-new-york
- **sito:** https://www.westhousehotelnewyork.com/?utm_source=google&utm_medium=organic&utm_campaign=googlelisting&utm_id=gmb
- **Google Maps:** https://maps.google.com/?cid=9662003787025300738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/westhouse-hotel-new-york.it.html

### 29. B&B Valentina
- **id:** `a82dabcd-e67a-4719-824b-1e019583dca4`
- **source:** onboarding
- **slug:** `b-b-valentina-niardo`
- **città:** Niardo
- **indirizzo:** Via Falger, 13, 25050 Niardo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-valentina-niardo
- **sito:** http://airbnb.it/h/bnbvalentina
- **Google Maps:** https://maps.google.com/?cid=4031399292785848888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-valentina-niardo.it.html

### 30. Hotel Parisi
- **id:** `e21bfc54-7d74-452e-a27c-5b37880513ca`
- **source:** onboarding
- **slug:** `hotel-parisi-nichelino`
- **città:** Nichelino
- **indirizzo:** Via Luigi, Via Galvani, 19, 10042 Nichelino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parisi-nichelino
- **sito:** https://hotelparisi.it/
- **Google Maps:** https://maps.google.com/?cid=1911720715217329156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parisi-nichelino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
