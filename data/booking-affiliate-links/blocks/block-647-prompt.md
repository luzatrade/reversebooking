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

## Batch 647 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Villamorosa
- **id:** `cb0dad56-13ce-4278-9755-143a9feabf8c`
- **source:** onboarding
- **slug:** `b-b-villamorosa-vicopisano`
- **città:** Vicopisano
- **indirizzo:** Via Provinciale Vicarese, 27, 56010 Vicopisano PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villamorosa-vicopisano
- **sito:** https://www.villamorosa.com/
- **Google Maps:** https://maps.google.com/?cid=3885271590685432119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villamorosa-vicopisano.it.html

### 2. L'oliveto San Giovanni
- **id:** `f921ed84-2ed6-49d1-85d5-64188bb2d500`
- **source:** onboarding
- **slug:** `l-oliveto-san-giovanni-vicopisano`
- **città:** Vicopisano
- **indirizzo:** Str. Provinciale 2 Vicarese, 205, 56010 Vicopisano PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oliveto-san-giovanni-vicopisano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11660786998501552063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oliveto-san-giovanni-vicopisano.it.html

### 3. Villa Fiona
- **id:** `b43f63c1-5d41-4b67-bcdd-d8d501b683a9`
- **source:** onboarding
- **slug:** `villa-fiona-vicopisano`
- **città:** Vicopisano
- **indirizzo:** Località Le Risaie, 1, 56010 Vicopisano PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-fiona-vicopisano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17983435156561574389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-fiona-vicopisano.it.html

### 4. Villa Lenzi's B&B (TrOvare TUSCANY)
- **id:** `caa65296-f9b7-4d29-a72c-6800a2ad04fb`
- **source:** onboarding
- **slug:** `villa-lenzi-s-b-b-trovare-tuscany-vicopisano`
- **città:** Vicopisano
- **indirizzo:** Viale Armando Diaz, 83, 56010 Vicopisano PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lenzi-s-b-b-trovare-tuscany-vicopisano
- **sito:** http://www.trovaretuscany.it/
- **Google Maps:** https://maps.google.com/?cid=1177507026141584973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lenzi-s-b-b-trovare-tuscany-vicopisano.it.html

### 5. VillinoGlicine
- **id:** `5f5aefa5-5810-404a-a785-fc6241a259f5`
- **source:** onboarding
- **slug:** `villinoglicine-vicopisano`
- **città:** Vicopisano
- **indirizzo:** Località Belvedere, 2, 56010 Vicopisano PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villinoglicine-vicopisano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10663313144444831332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villinoglicine-vicopisano.it.html

### 6. B&B Torre Cives
- **id:** `a1062c47-8d5f-46df-931e-f0aa2a0c6efe`
- **source:** onboarding
- **slug:** `b-b-torre-cives-vidracco`
- **città:** Vidracco
- **indirizzo:** Via Muriaglio, 18, 10080 Vidracco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-torre-cives-vidracco
- **sito:** https://torrecives.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=9602941418481402489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-torre-cives-vidracco.it.html

### 7. CasaRosada Wellness-Healing Retreat
- **id:** `e40f4047-96fd-4a57-bdb1-90a2a1e3598c`
- **source:** onboarding
- **slug:** `casarosada-wellness-healing-retreat-vidracco`
- **città:** Vidracco
- **indirizzo:** Via Camillo Benso Conte di Cavour, 5, 10080 Vidracco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casarosada-wellness-healing-retreat-vidracco
- **sito:** http://www.casarosadawellness.com/
- **Google Maps:** https://maps.google.com/?cid=634798986617491840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casarosada-wellness-healing-retreat-vidracco.it.html

### 8. BoutiqueHOTEL Donauwalzer
- **id:** `95b9f3a4-11de-4e8a-98b8-192643deef35`
- **source:** onboarding
- **slug:** `boutiquehotel-donauwalzer-vienna`
- **città:** Vienna
- **indirizzo:** Hernalser Gürtel 27, 1170 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutiquehotel-donauwalzer-vienna
- **sito:** https://www.donauwalzer.at/?utm_source=google&utm_medium=organic&utm_campaign=Knowledge_Graph
- **Google Maps:** https://maps.google.com/?cid=1847621486299638224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutiquehotel-donauwalzer-vienna.it.html

### 9. Flemings Selection Hotel Wien-City
- **id:** `aae27123-696a-4677-bb37-d8264be04f7b`
- **source:** onboarding
- **slug:** `flemings-selection-hotel-wien-city-vienna`
- **città:** Vienna
- **indirizzo:** Josefstädter Str. 10-12, 1080 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/flemings-selection-hotel-wien-city-vienna
- **sito:** https://www.flemings-hotels.com/wien-city-selection-hotel
- **Google Maps:** https://maps.google.com/?cid=16163777703169169695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/flemings-selection-hotel-wien-city-vienna.it.html

### 10. Holiday Inn - the niu, Franz Vienna, an IHG Hotel
- **id:** `dea36fb3-d8a2-475e-a66a-30455c571058`
- **source:** onboarding
- **slug:** `holiday-inn-the-niu-franz-vienna-an-ihg-hotel-vienna`
- **città:** Vienna
- **indirizzo:** Dresdner Str. 111, 1200 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-inn-the-niu-franz-vienna-an-ihg-hotel-vienna
- **sito:** https://www.ihg.com/holiday-inn-the-niu/hotels/gb/en/vienna/viefa/hoteldetail?cm_mmc=GoogleMaps-_-HI-_-AT-_-VIEFA
- **Google Maps:** https://maps.google.com/?cid=11989237739532537332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-inn-the-niu-franz-vienna-an-ihg-hotel-vienna.it.html

### 11. Hotel Am Parkring
- **id:** `60fb4227-5f8f-4901-964d-e011b972bd65`
- **source:** onboarding
- **slug:** `hotel-am-parkring-vienna`
- **città:** Vienna
- **indirizzo:** Parkring 12, 1010 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-am-parkring-vienna
- **sito:** https://www.hotelamparkring.wien/
- **Google Maps:** https://maps.google.com/?cid=11721977225572794978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-am-parkring-vienna.it.html

### 12. Hotel Astoria Vienna, Curio Collection by Hilton
- **id:** `728c14d0-fb3c-494e-a6b7-86cc6f794b19`
- **source:** onboarding
- **slug:** `hotel-astoria-vienna-curio-collection-by-hilton-vienna`
- **città:** Vienna
- **indirizzo:** Kärntner Strasse 32-34, Führichgasse 1, 1010 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-astoria-vienna-curio-collection-by-hilton-vienna
- **sito:** https://www.hilton.com/en/hotels/vieasqq-hotel-astoria-vienna/?SEO_id=GMB-EMEA-QQ-VIEASQQ
- **Google Maps:** https://maps.google.com/?cid=10927112408824089385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-astoria-vienna-curio-collection-by-hilton-vienna.it.html

### 13. Hotel Das Tigra
- **id:** `5014ac42-9e0e-412f-8b6f-53b919096a74`
- **source:** onboarding
- **slug:** `hotel-das-tigra-vienna`
- **città:** Vienna
- **indirizzo:** Tiefer Graben 14-20, 1010 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-das-tigra-vienna
- **sito:** https://www.hotel-tigra.at/?utm_source=google&utm_medium=organic&utm_campaign=Knowledge_Graph
- **Google Maps:** https://maps.google.com/?cid=775866518147087048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-das-tigra-vienna.it.html

### 14. Hotel Grand Ferdinand Wien
- **id:** `9490f469-3517-4e2b-a188-ca0dbd9869fb`
- **source:** onboarding
- **slug:** `hotel-grand-ferdinand-wien-vienna`
- **città:** Vienna
- **indirizzo:** Schubertring 10-12, 1010 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grand-ferdinand-wien-vienna
- **sito:** https://grandferdinand.com/?utm_source=google&utm_medium=organic&utm_campaign=gmb
- **Google Maps:** https://maps.google.com/?cid=7652365988384573926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grand-ferdinand-wien-vienna.it.html

### 15. Hotel Royal
- **id:** `9201c31d-1dd9-42f4-84fc-454d74abae39`
- **source:** onboarding
- **slug:** `hotel-royal-vienna`
- **città:** Vienna
- **indirizzo:** Singerstraße 3/10 Stock, 1010 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-royal-vienna
- **sito:** http://www.hotelroyal.at/
- **Google Maps:** https://maps.google.com/?cid=14277352044289364104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-royal-vienna.it.html

### 16. Hotel Sans Souci Wien
- **id:** `48d465f9-90d0-4a00-9edc-32827198f9fa`
- **source:** onboarding
- **slug:** `hotel-sans-souci-wien-vienna`
- **città:** Vienna
- **indirizzo:** Burggasse 2, 1070 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sans-souci-wien-vienna
- **sito:** http://www.sanssouci-wien.com/
- **Google Maps:** https://maps.google.com/?cid=9150769214042267772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sans-souci-wien-vienna.it.html

### 17. Jaz in the City Vienna
- **id:** `99c192f9-a6aa-42a4-928c-712967d1ad3c`
- **source:** onboarding
- **slug:** `jaz-in-the-city-vienna-vienna`
- **città:** Vienna
- **indirizzo:** Windmühlgasse 28, 1060 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jaz-in-the-city-vienna-vienna
- **sito:** https://hrewards.com/de/jaz-in-the-city-vienna?wt_mc=seo_listing.jaz.yext.wien.hotel_link.text_cta
- **Google Maps:** https://maps.google.com/?cid=6081030185897930479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jaz-in-the-city-vienna-vienna.it.html

### 18. Le Méridien Vienna
- **id:** `46e206cd-c0a0-4420-a6c2-904e2ae6a82a`
- **source:** onboarding
- **slug:** `le-meridien-vienna-vienna`
- **città:** Vienna
- **indirizzo:** Robert-Stolz-Platz 1, 1010 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-meridien-vienna-vienna
- **sito:** https://www.marriott.com/en-us/hotels/viemd-le-meridien-vienna/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=3943181330287564410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-meridien-vienna-vienna.it.html

### 19. Leonardo Hotel Vienna Hauptbahnhof
- **id:** `681c20bd-1276-4ed7-8caa-af4f92059ddb`
- **source:** onboarding
- **slug:** `leonardo-hotel-vienna-hauptbahnhof-vienna`
- **città:** Vienna
- **indirizzo:** Gerhard-Bronner-Straße 5, 1100 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leonardo-hotel-vienna-hauptbahnhof-vienna
- **sito:** https://www.leonardo-hotels.de/vienna/leonardo-hotel-vienna-hauptbahnhof?utm_source=gmb&utm_medium=link_site_gmb&utm_campaign=leonardo-hotel-vienna-hauptbahnhof
- **Google Maps:** https://maps.google.com/?cid=11518839144028948722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leonardo-hotel-vienna-hauptbahnhof-vienna.it.html

### 20. Rosewood Vienna
- **id:** `a6f8583f-9371-4607-9353-9211e13d6b51`
- **source:** onboarding
- **slug:** `rosewood-vienna-vienna`
- **città:** Vienna
- **indirizzo:** Peterspl. 7, 1010 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosewood-vienna-vienna
- **sito:** https://www.rosewoodhotels.com/en/vienna
- **Google Maps:** https://maps.google.com/?cid=6245364101113855450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosewood-vienna-vienna.it.html

### 21. The Guesthouse Vienna
- **id:** `e6c7b936-2885-499a-b302-d1eaebb4ea2b`
- **source:** onboarding
- **slug:** `the-guesthouse-vienna-vienna`
- **città:** Vienna
- **indirizzo:** Führichgasse 10, 1010 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-guesthouse-vienna-vienna
- **sito:** http://www.theguesthouse.at/
- **Google Maps:** https://maps.google.com/?cid=11465280200739463699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-guesthouse-vienna-vienna.it.html

### 22. The Ritz-Carlton, Vienna
- **id:** `b3971104-5b6d-4130-adb6-8fd2b709b8f5`
- **source:** onboarding
- **slug:** `the-ritz-carlton-vienna-vienna`
- **città:** Vienna
- **indirizzo:** Schubertring 5-7, 1010 Wien
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-ritz-carlton-vienna-vienna
- **sito:** https://www.ritzcarlton.com/en/hotels/vierz-the-ritz-carlton-vienna/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=7486520885917135285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-ritz-carlton-vienna-vienna.it.html

### 23. Hotel Raito Amalfi Coast
- **id:** `1307e2bb-bbd6-4974-a618-a11694d2bd77`
- **source:** onboarding
- **slug:** `hotel-raito-amalfi-coast-vietri-sul-mare`
- **città:** Vietri sul Mare
- **indirizzo:** Via Nuova Raito, 9, 84019 Vietri sul Mare SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-raito-amalfi-coast-vietri-sul-mare
- **sito:** http://www.hotelraito.it/
- **Google Maps:** https://maps.google.com/?cid=13854113147751543847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-raito-amalfi-coast-vietri-sul-mare.it.html

### 24. Villa Paradise Amalfi Coast
- **id:** `ab9e96e3-d8fd-416b-b167-4b894e2e9d54`
- **source:** onboarding
- **slug:** `villa-paradise-amalfi-coast-vietri-sul-mare`
- **città:** Vietri sul Mare
- **indirizzo:** Strada Statale Amalfitana, 41, 84019 Vietri sul Mare SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-paradise-amalfi-coast-vietri-sul-mare
- **sito:** https://villaparadiseamalfi.it/
- **Google Maps:** https://maps.google.com/?cid=6321046138138385096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-paradise-amalfi-coast-vietri-sul-mare.it.html

### 25. Affittacamere La Martina
- **id:** `a9a64177-a142-4ecc-b091-d99a4b05fc5a`
- **source:** onboarding
- **slug:** `affittacamere-la-martina-vigano-san-martino`
- **città:** Vigano San Martino
- **indirizzo:** Via Nazionale, 26, 24060 Vigano San Martino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-martina-vigano-san-martino
- **sito:** http://www.barlamartina.it/
- **Google Maps:** https://maps.google.com/?cid=17537713395713287893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-martina-vigano-san-martino.it.html

### 26. B&B COLLE DEL SOLE
- **id:** `d0003532-9d76-4406-aa89-a4dc3a9fd6c7`
- **source:** onboarding
- **slug:** `b-b-colle-del-sole-vigano-san-martino`
- **città:** Vigano San Martino
- **indirizzo:** Via Gallo, 4, 24060 Vigano San Martino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-colle-del-sole-vigano-san-martino
- **sito:** http://www.bbcolledelsole.it/
- **Google Maps:** https://maps.google.com/?cid=9560820705423432416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-colle-del-sole-vigano-san-martino.it.html

### 27. Country Club La Tortiola
- **id:** `b427a0bf-8b66-402e-8e58-4baf6507ca69`
- **source:** onboarding
- **slug:** `country-club-la-tortiola-vigarano-mainarda`
- **città:** Vigarano Mainarda
- **indirizzo:** Via Tortiola, 15, 44049 Vigarano Mainarda FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-club-la-tortiola-vigarano-mainarda
- **sito:** https://mareeit.cyou/country-club-tortiola-g2xf78
- **Google Maps:** https://maps.google.com/?cid=3857942995159297147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-club-la-tortiola-vigarano-mainarda.it.html

### 28. Montemezzi hotel
- **id:** `613be392-1354-4c54-899c-892834f38dad`
- **source:** onboarding
- **slug:** `montemezzi-hotel-vigasio`
- **città:** Vigasio
- **indirizzo:** Via Verona, 92, 37068 Vigasio VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/montemezzi-hotel-vigasio
- **sito:** https://www.montemezzi.it/?utm_source=google&utm_medium=organic&utm_campaign=Knowledge_Graph
- **Google Maps:** https://maps.google.com/?cid=10992081666470393445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/montemezzi-hotel-vigasio.it.html

### 29. Cascina Mora Bassa
- **id:** `e33a4d11-7243-4d9f-833a-a6b5b35e9dea`
- **source:** onboarding
- **slug:** `cascina-mora-bassa-vigevano`
- **città:** Vigevano
- **indirizzo:** Str. Morabassa, 18, 27029 Vigevano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-mora-bassa-vigevano
- **sito:** http://www.morabassa.it/
- **Google Maps:** https://maps.google.com/?cid=5162250231925015133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-mora-bassa-vigevano.it.html

### 30. Gruppo Luxe Domus
- **id:** `0cbc8934-228a-477b-acad-069d8b47cb0e`
- **source:** onboarding
- **slug:** `gruppo-luxe-domus-vigevano`
- **città:** Vigevano
- **indirizzo:** Via Vecchia per Cilavegna, 39, 27029 Vigevano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gruppo-luxe-domus-vigevano
- **sito:** http://www.luxedomus.it/
- **Google Maps:** https://maps.google.com/?cid=13664006051709963321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gruppo-luxe-domus-vigevano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
