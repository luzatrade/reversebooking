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

## Batch 535 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. BED&BREAKFAST APRICOT
- **id:** `9f83ca16-221f-4210-9c36-c646335d295f`
- **source:** onboarding
- **slug:** `bed-breakfast-apricot-pozzuolo-del-friuli`
- **città:** Pozzuolo del Friuli
- **indirizzo:** Via XXV Aprile, 7B, 33050 Pozzuolo del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-apricot-pozzuolo-del-friuli
- **sito:** https://bedbreakfast-apricot.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=994245446646056489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-apricot-pozzuolo-del-friuli.it.html

### 2. Alle Robinie bed & breakfast
- **id:** `a4f05622-e4e6-41a9-94e7-6ffca645b408`
- **source:** onboarding
- **slug:** `alle-robinie-bed-breakfast-pradamano`
- **città:** Pradamano
- **indirizzo:** Via Orsaria, 14, 33040 Pradamano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alle-robinie-bed-breakfast-pradamano
- **sito:** https://staid-hotel.com/alle-robinie-italy
- **Google Maps:** https://maps.google.com/?cid=10480976842926614197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alle-robinie-bed-breakfast-pradamano.it.html

### 3. Alloggio Agrituristico Conte Ottelio
- **id:** `8c266852-fd84-4b02-9490-c9cfd5a066fe`
- **source:** onboarding
- **slug:** `alloggio-agrituristico-conte-ottelio-pradamano`
- **città:** Pradamano
- **indirizzo:** Via Torricelle, 12, 33040 Pradamano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-agrituristico-conte-ottelio-pradamano
- **sito:** https://www.agriturismoconteottelio.com/
- **Google Maps:** https://maps.google.com/?cid=1881377228500556604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-agrituristico-conte-ottelio-pradamano.it.html

### 4. Standard Hotel Udine
- **id:** `99730841-d458-43d9-9152-c3f7355fe159`
- **source:** onboarding
- **slug:** `standard-hotel-udine-pradamano`
- **città:** Pradamano
- **indirizzo:** Via Pier Paolo Pasolini, 4, 33040 Pradamano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/standard-hotel-udine-pradamano
- **sito:** http://www.standardhoteludine.it/
- **Google Maps:** https://maps.google.com/?cid=7753992961394916265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/standard-hotel-udine-pradamano.it.html

### 5. Albergo La Pace
- **id:** `f06df051-315f-4c8b-a853-b017d2d10129`
- **source:** onboarding
- **slug:** `albergo-la-pace-pradleves`
- **città:** Pradleves
- **indirizzo:** Via IV Novembre, 37, 12027 Pradleves CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-pace-pradleves
- **sito:** https://www.albergodellapace.it/
- **Google Maps:** https://maps.google.com/?cid=7191832195967712110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-pace-pradleves.it.html

### 6. City-Inn Hotel
- **id:** `ec7d3f29-9d05-4726-83f1-d0efe9f4bf37`
- **source:** onboarding
- **slug:** `city-inn-hotel-prague`
- **città:** Prague
- **indirizzo:** Hybernská 13, 110 00 Praha 1-Nové Město
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/city-inn-hotel-prague
- **sito:** http://www.city-inn.cz/
- **Google Maps:** https://maps.google.com/?cid=12956769158268641792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/city-inn-hotel-prague.it.html

### 7. Golden City Hotel Garni
- **id:** `5853dfa2-e0fc-4267-bd55-a30877a3ed3c`
- **source:** onboarding
- **slug:** `golden-city-hotel-garni-prague`
- **città:** Prague
- **indirizzo:** Táboritská 913/3, 130 00 Praha 3-Žižkov
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/golden-city-hotel-garni-prague
- **sito:** http://www.goldencity.cz/
- **Google Maps:** https://maps.google.com/?cid=5770599088834309051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/golden-city-hotel-garni-prague.it.html

### 8. Hotel City - Central
- **id:** `7fd2630b-031c-4fbf-afe8-c76e20cbf554`
- **source:** onboarding
- **slug:** `hotel-city-central-prague`
- **città:** Prague
- **indirizzo:** Sokolská 1492/21, 120 00 Praha 2-Nové Město
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-city-central-prague
- **sito:** http://www.city-central.cz/
- **Google Maps:** https://maps.google.com/?cid=16533866611815490015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-city-central-prague.it.html

### 9. Hotel City Bell Praha
- **id:** `048e297b-6999-4324-aad4-54044e67a0db`
- **source:** onboarding
- **slug:** `hotel-city-bell-praha-prague`
- **città:** Prague
- **indirizzo:** Belgická 10, 120 00 Praha 2-Vinohrady
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-city-bell-praha-prague
- **sito:** https://www.citybell.cz/
- **Google Maps:** https://maps.google.com/?cid=2525622065899781483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-city-bell-praha-prague.it.html

### 10. Hotel City Centre
- **id:** `e7772702-73e1-4f5e-a44b-41770d4e0fa4`
- **source:** onboarding
- **slug:** `hotel-city-centre-prague`
- **città:** Prague
- **indirizzo:** Revoluční 1081/4, Nové Město, 110 00 Praha-Praha 1
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-city-centre-prague
- **sito:** http://www.city-centre.cz/
- **Google Maps:** https://maps.google.com/?cid=8446090102987566199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-city-centre-prague.it.html

### 11. Hotel NH Collection Prague Carlo IV
- **id:** `410f6378-486d-4807-b39f-a383735924ec`
- **source:** onboarding
- **slug:** `hotel-nh-collection-prague-carlo-iv-prague`
- **città:** Prague
- **indirizzo:** Senovážné nám. 13/991, Nové Město, 110 00 Praha-Praha 1
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-collection-prague-carlo-iv-prague
- **sito:** https://www.nh-hotels.com/en/hotel/nh-collection-prague-carlo-iv?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=3578717135163018450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-collection-prague-carlo-iv-prague.it.html

### 12. Hotel Prague Center Superior
- **id:** `ab862b4e-7667-4ee2-a4a0-62485bb2803e`
- **source:** onboarding
- **slug:** `hotel-prague-center-superior-prague`
- **città:** Prague
- **indirizzo:** Legerova 1844/32, 120 00 Praha 2-Nové Město
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-prague-center-superior-prague
- **sito:** https://www.hotelsuperior.cz/
- **Google Maps:** https://maps.google.com/?cid=4171433253023358809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-prague-center-superior-prague.it.html

### 13. Hotel Prague Centre Plaza
- **id:** `c9ef1ed0-6167-4832-98be-dff88ba50064`
- **source:** onboarding
- **slug:** `hotel-prague-centre-plaza-prague`
- **città:** Prague
- **indirizzo:** Fügnerovo nám. 1806 /1, Nové Město, 120 00 Praha-Praha 2
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-prague-centre-plaza-prague
- **sito:** http://www.praguecentreplaza.cz/
- **Google Maps:** https://maps.google.com/?cid=7357240143426036320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-prague-centre-plaza-prague.it.html

### 14. Hotel Trevi
- **id:** `6f92959f-6713-4d26-819e-a67fdd6064ab`
- **source:** onboarding
- **slug:** `hotel-trevi-prague`
- **città:** Prague
- **indirizzo:** Záhřebská 562/41, 120 00 Praha 2-Vinohrady
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trevi-prague
- **sito:** https://hoteltreviprague.com/
- **Google Maps:** https://maps.google.com/?cid=16027550088282139791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trevi-prague.it.html

### 15. Hotel UNIQUE
- **id:** `bbcbafe7-4a3a-4985-a93e-c822a8b1d674`
- **source:** onboarding
- **slug:** `hotel-unique-prague`
- **città:** Prague
- **indirizzo:** Uruguayská 540/20, Vinohrady, 120 00 Praha-Praha 2
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-unique-prague
- **sito:** https://www.hotelunique.cz/
- **Google Maps:** https://maps.google.com/?cid=2877274572029081497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-unique-prague.it.html

### 16. ibis Praha Old Town
- **id:** `408042ef-dc1b-47ba-a39f-0f2cc787e7e0`
- **source:** onboarding
- **slug:** `ibis-praha-old-town-prague`
- **città:** Prague
- **indirizzo:** Na Poříčí 5, Nové Město, 110 00 Praha-Praha 1
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ibis-praha-old-town-prague
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=5477&merchantid=seo-maps-CZ-5477&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=9091370218339582736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ibis-praha-old-town-prague.it.html

### 17. Prague City hotel
- **id:** `a7d20d62-c2a1-4f0a-b8c7-18a76cad6ff7`
- **source:** onboarding
- **slug:** `prague-city-hotel-prague`
- **città:** Prague
- **indirizzo:** 13, Štítného 363, 130 00 Praha 3-Žižkov
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/prague-city-hotel-prague
- **sito:** http://www.hotelpraguecity.com/
- **Google Maps:** https://maps.google.com/?cid=9583743979887394260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/prague-city-hotel-prague.it.html

### 18. Prague Season Hotel
- **id:** `b0ed4015-9ba9-489b-a254-98715c5bdbb7`
- **source:** onboarding
- **slug:** `prague-season-hotel-prague`
- **città:** Prague
- **indirizzo:** Legerova 24, Nové Město, 120 00 Praha-Praha 2
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/prague-season-hotel-prague
- **sito:** http://www.pragueseason.com/
- **Google Maps:** https://maps.google.com/?cid=16235212571548747326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/prague-season-hotel-prague.it.html

### 19. Ramada by Wyndham Prague City Centre
- **id:** `1988243a-86e8-4f2a-b2b3-f203c6974a68`
- **source:** onboarding
- **slug:** `ramada-by-wyndham-prague-city-centre-prague`
- **città:** Prague
- **indirizzo:** 41, Václavské nám. 820, 110 00 Praha 1-Nové Město
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ramada-by-wyndham-prague-city-centre-prague
- **sito:** https://www.hotelramadapraguecity.cz/
- **Google Maps:** https://maps.google.com/?cid=3977257827330709641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ramada-by-wyndham-prague-city-centre-prague.it.html

### 20. Wenceslas Square Hotel
- **id:** `a10ef5f6-3213-438d-94a1-c3e38edacb19`
- **source:** onboarding
- **slug:** `wenceslas-square-hotel-prague`
- **città:** Prague
- **indirizzo:** 13, Mezibranská 1450, Nové Město, 110 00 Praha-Praha 1
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wenceslas-square-hotel-prague
- **sito:** http://www.wenceslassquare.cz/
- **Google Maps:** https://maps.google.com/?cid=1567358153053203028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wenceslas-square-hotel-prague.it.html

### 21. A Casa di Angela
- **id:** `42e316ba-8b08-4971-b9e7-d761703f68bd`
- **source:** onboarding
- **slug:** `a-casa-di-angela-praia-a-mare`
- **città:** Praia a Mare
- **indirizzo:** V. dei Mercanti, 58, 87028 Praia a Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-angela-praia-a-mare
- **sito:** http://www.acasadiangela.com/
- **Google Maps:** https://maps.google.com/?cid=5270845627354024099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-angela-praia-a-mare.it.html

### 22. AD UN PASSO DAL MARE
- **id:** `fd9064a2-000c-490b-8851-d37d08504e58`
- **source:** onboarding
- **slug:** `ad-un-passo-dal-mare-praia-a-mare`
- **città:** Praia a Mare
- **indirizzo:** Via Vincenzo Bellini, 7, 87028 Praia a Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ad-un-passo-dal-mare-praia-a-mare
- **sito:** https://www.booking.com/hotel/it/ad-un-passo-dal-mare-praia-a-mare.it.html?aid=358297&label=metagha-link-LUIT-hotel-7360288_dev-mobile_los-1_bw-0_dow-Sunday_defdate-1_room-0_gstadt-2_rateid-public_aud-0_gacid-6554843457_mcid-10_ppa-0_clrid-0_ad-1_gstkid-0_checkin-20240526_ppt-_lp-2380_r-12985294617248998694&sid=e5eb8a361a7abc18e564be830a3b8388&all_sr_blocks=736028802_348025749_2_1_0;checkin=2024-05-26;checkout=2024-05-27;dest_id=-125696;dest_type=city;dist=0;group_adults=2;group_children=0;hapos=1;highlighted_blocks=736028802_348025749_2_1_0;hpos=1;matching_block_id=736028802_348025749_2_1_0;no_rooms=1;req_adults=2;req_children=0;room1=A%2CA;sb_price_type=total;sr_order=popularity;sr_pri_blocks=736028802_348025749_2_1_0__5900;srepoch=1716698409;srpvid=ab3020d3a37901ec;type=total;ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=2100313885110016230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ad-un-passo-dal-mare-praia-a-mare.it.html

### 23. B&B Isola Dino sweet home
- **id:** `86bfa7a5-b8ec-4b48-b254-4d9c2eb0cb58`
- **source:** onboarding
- **slug:** `b-b-isola-dino-sweet-home-praia-a-mare`
- **città:** Praia a Mare
- **indirizzo:** Via Cristoforo Colombo, 40, 87028 Praia a Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-isola-dino-sweet-home-praia-a-mare
- **sito:** http://www.isoladinobbsweethome.com/it
- **Google Maps:** https://maps.google.com/?cid=11012402225544244377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-isola-dino-sweet-home-praia-a-mare.it.html

### 24. Hotel Calabria
- **id:** `c6ef855d-bbea-4cee-9966-a04764a950b4`
- **source:** onboarding
- **slug:** `hotel-calabria-praia-a-mare`
- **città:** Praia a Mare
- **indirizzo:** Via Roma, 58, 87028 Praia a Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-calabria-praia-a-mare
- **sito:** https://www.facebook.com/hotelcalabria
- **Google Maps:** https://maps.google.com/?cid=17709111486188631701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-calabria-praia-a-mare.it.html

### 25. Hotel Garden
- **id:** `de110d91-263e-49cb-846c-7de05323851f`
- **source:** onboarding
- **slug:** `hotel-garden-agli`
- **città:** Praia a Mare
- **indirizzo:** Via Roma, 8, 87028 Praia a Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garden-agli
- **sito:** https://www.gardenpraia.it/
- **Google Maps:** https://maps.google.com/?cid=11659481752360205177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garden-agli.it.html

### 26. HOTEL GERMANIA
- **id:** `4eb945f9-b580-4c6e-92a8-0023e06cd601`
- **source:** onboarding
- **slug:** `hotel-germania-praia-a-mare`
- **città:** Praia a Mare
- **indirizzo:** Hotel germania, Via Roma, 44, 87028 Praia a Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-germania-praia-a-mare
- **sito:** https://www.hotelgermaniapraia.it/
- **Google Maps:** https://maps.google.com/?cid=8066249612231284002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-germania-praia-a-mare.it.html

### 27. Hotel Joli'
- **id:** `3c7386a3-0cfa-4946-b694-9411f1d272b8`
- **source:** onboarding
- **slug:** `hotel-joli-praia-a-mare`
- **città:** Praia a Mare
- **indirizzo:** Via L. Giugni, 32, 87028 Praia a Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-joli-praia-a-mare
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2015176122873967421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-joli-praia-a-mare.it.html

### 28. Hotel Praja mare
- **id:** `6588e790-10bb-4f64-8a27-8805a4729161`
- **source:** onboarding
- **slug:** `hotel-praja-mare-praia-a-mare`
- **città:** Praia a Mare
- **indirizzo:** Via Giuseppe Garibaldi, 27, 87028 Praia a Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-praja-mare-praia-a-mare
- **sito:** http://www.hotelprajamare.it/
- **Google Maps:** https://maps.google.com/?cid=2138935554196609267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-praja-mare-praia-a-mare.it.html

### 29. Hotel Residenza del Golfo
- **id:** `ac6b4a6d-c22b-4285-b30d-d1ac278fbf06`
- **source:** onboarding
- **slug:** `hotel-residenza-del-golfo-praia-a-mare`
- **città:** Praia a Mare
- **indirizzo:** Viale Europa, Loc. Foresta, 87028 Praia a Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residenza-del-golfo-praia-a-mare
- **sito:** https://hotelresidenzadelgolfo.it/
- **Google Maps:** https://maps.google.com/?cid=10763391020423031338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residenza-del-golfo-praia-a-mare.it.html

### 30. Hotel TEA Praia
- **id:** `a6893fa8-2b4e-4605-a143-94aa477e3ba9`
- **source:** onboarding
- **slug:** `hotel-tea-praia-praia-a-mare`
- **città:** Praia a Mare
- **indirizzo:** Via Dante Alighieri, 60, 87028 Praia a Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tea-praia-praia-a-mare
- **sito:** http://www.teapraia.it/
- **Google Maps:** https://maps.google.com/?cid=12564265023277051421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tea-praia-praia-a-mare.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
