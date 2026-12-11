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

## Batch 003 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Smart Room Abbadia San Salvatore
- **id:** `5dbec892-db4d-4664-90bb-822b0a65e7e7`
- **source:** onboarding
- **slug:** `smart-room-abbadia-san-salvatore-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Piazza della Repubblica, 22, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smart-room-abbadia-san-salvatore-abbadia-san-salvatore
- **sito:** https://www.facebook.com/profile.php?id=100092582393280&mibextid=ZbWKwL
- **Google Maps:** https://maps.google.com/?cid=10506346072065242089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smart-room-abbadia-san-salvatore-abbadia-san-salvatore.it.html

### 2. Agriturismo Villa Gaia Cabras
- **id:** `396d0165-ed84-414b-b5d3-383c8d158aa2`
- **source:** onboarding
- **slug:** `agriturismo-villa-gaia-cabras-abbasanta`
- **città:** Abbasanta
- **indirizzo:** SP7, 09072 San Salvatore OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-gaia-cabras-abbasanta
- **sito:** http://www.agriturvillagaia.it/
- **Google Maps:** https://maps.google.com/?cid=10406018351545858757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-gaia-cabras-abbasanta.it.html

### 3. B&B Affittacamere Perdalonga
- **id:** `131ac2a5-a9ca-4a45-8eb3-5a3d359ad090`
- **source:** onboarding
- **slug:** `b-b-affittacamere-perdalonga-abbasanta`
- **città:** Abbasanta
- **indirizzo:** Via Marco Polo, 8E, 09071 Abbasanta OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-affittacamere-perdalonga-abbasanta
- **sito:** https://elifrecommends.eu/perdalonga-italy
- **Google Maps:** https://maps.google.com/?cid=824660970229845813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-affittacamere-perdalonga-abbasanta.it.html

### 4. Bed & Breakfast Al piano di sopra
- **id:** `4b511cc7-4fe5-436f-8cb3-606bfca6ab3c`
- **source:** onboarding
- **slug:** `bed-breakfast-al-piano-di-sopra-abbasanta`
- **città:** Abbasanta
- **indirizzo:** Piazza Porcu, 1, 09071 Abbasanta OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-al-piano-di-sopra-abbasanta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16230621056987190174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-al-piano-di-sopra-abbasanta.it.html

### 5. Country Hotel Mandra Edera
- **id:** `9505502b-a3a3-406f-a851-4fe2bd5a2cf8`
- **source:** onboarding
- **slug:** `country-hotel-mandra-edera-abbasanta`
- **città:** Abbasanta
- **indirizzo:** Località Mandra Edera, 09071 Abbasanta OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-hotel-mandra-edera-abbasanta
- **sito:** https://country-hotel-mandra-edera.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=7108617986163744058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-hotel-mandra-edera-abbasanta.it.html

### 6. Le Sughere Societa' Cooperativa
- **id:** `7a330d5c-795e-42b9-9fdd-3c663ebf6d76`
- **source:** onboarding
- **slug:** `le-sughere-societa-cooperativa-abbasanta`
- **città:** Abbasanta
- **indirizzo:** Localita' Bena Buleos, 09071 Abbasanta OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-sughere-societa-cooperativa-abbasanta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17643150746563767572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-sughere-societa-cooperativa-abbasanta.it.html

### 7. Regia Hotel
- **id:** `e25566dc-cedc-447c-bf9d-73bcbd7a50d9`
- **source:** onboarding
- **slug:** `regia-hotel-abbasanta`
- **città:** Abbasanta
- **indirizzo:** Strada Provinciale n 15 sn, 09071 Abbasanta OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/regia-hotel-abbasanta
- **sito:** http://www.regiahotel.com/
- **Google Maps:** https://maps.google.com/?cid=7067278066199154233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/regia-hotel-abbasanta.it.html

### 8. ROSA DEI VENTI ROOMS
- **id:** `dd86f8b7-859e-4468-9520-c38526fadebb`
- **source:** onboarding
- **slug:** `rosa-dei-venti-rooms-abbasanta`
- **città:** Abbasanta
- **indirizzo:** Via Giacomo Matteotti, 20, 09071 Abbasanta OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosa-dei-venti-rooms-abbasanta
- **sito:** http://perdalongaroomlarosadeiventi.it/
- **Google Maps:** https://maps.google.com/?cid=14008667513617563433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosa-dei-venti-rooms-abbasanta.it.html

### 9. Agriturismo Borgo San Martino
- **id:** `51c93193-da4b-4d55-90a9-532c1a43928e`
- **source:** onboarding
- **slug:** `agriturismo-borgo-san-martino-abbateggio`
- **città:** Abbateggio
- **indirizzo:** Strada Comunale S. Martino, 2, 65020 Abbateggio PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-san-martino-abbateggio
- **sito:** http://www.borgosanmartino.eu/index.php/it/
- **Google Maps:** https://maps.google.com/?cid=4448555921029238554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-san-martino-abbateggio.it.html

### 10. Agriturismo Colle della Selva
- **id:** `16a9e46b-131f-4f38-ae3f-936fa4a70cc3`
- **source:** onboarding
- **slug:** `agriturismo-colle-della-selva-abbateggio`
- **città:** Abbateggio
- **indirizzo:** Contrada Selva, 6, 65020 Abbateggio PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-colle-della-selva-abbateggio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=950404588247907644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-colle-della-selva-abbateggio.it.html

### 11. Borgo Majella
- **id:** `e4d2d623-f1f1-4900-9517-7bc0449ae35d`
- **source:** onboarding
- **slug:** `borgo-majella-abbateggio`
- **città:** Abbateggio
- **indirizzo:** Via Col di Gotte 20, 65020 Abbateggio PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-majella-abbateggio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14648561139391625815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-majella-abbateggio.it.html

### 12. Casa dell’Orso
- **id:** `304c5bed-3be2-4d76-9643-416b6310322c`
- **source:** onboarding
- **slug:** `casa-dell-orso-abbateggio`
- **città:** Abbateggio
- **indirizzo:** Contrada S. Martino, 5c, 65020 Abbateggio PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dell-orso-abbateggio
- **sito:** https://www.casaorso.com/
- **Google Maps:** https://maps.google.com/?cid=5617765803821872695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dell-orso-abbateggio.it.html

### 13. Country House Antiche Dimore
- **id:** `b8527671-fd78-47fe-8b2a-bee9ef055c55`
- **source:** onboarding
- **slug:** `country-house-antiche-dimore-abbateggio`
- **città:** Abbateggio
- **indirizzo:** Contrada, Via Scalelle, 7, 65020 Abbateggio PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-antiche-dimore-abbateggio
- **sito:** http://www.antichedimore.net/
- **Google Maps:** https://maps.google.com/?cid=6917500950076613625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-antiche-dimore-abbateggio.it.html

### 14. Hotel Panorama
- **id:** `2e6d8c0d-a13a-4072-9fd2-91244c890a84`
- **source:** onboarding
- **slug:** `hotel-panorama-abbateggio`
- **città:** Abbateggio
- **indirizzo:** Via Trieste, 57, 65020 San Valentino In Abruzzo Citeriore PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-panorama-abbateggio
- **sito:** https://www.panoramaristorantehotel.it/
- **Google Maps:** https://maps.google.com/?cid=469776871312932816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-panorama-abbateggio.it.html

### 15. La casa dalle finestre blu B&B
- **id:** `847d8737-9302-436b-865b-6bb16d4c91c8`
- **source:** onboarding
- **slug:** `la-casa-dalle-finestre-blu-b-b-abbateggio`
- **città:** Abbateggio
- **indirizzo:** Contrada Cusano, 9, 65020 Abbateggio PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dalle-finestre-blu-b-b-abbateggio
- **sito:** http://www.lacasadallefinestreblu.com/
- **Google Maps:** https://maps.google.com/?cid=9110324689215552888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dalle-finestre-blu-b-b-abbateggio.it.html

### 16. La Quercia B&B
- **id:** `0f7084f0-7dd4-41bf-9782-d336cdcba660`
- **source:** onboarding
- **slug:** `la-quercia-b-b-abbateggio`
- **città:** Abbateggio
- **indirizzo:** Contrada colle della selva, 3, 65020 Abbateggio PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-quercia-b-b-abbateggio
- **sito:** http://www.laquercia.me/
- **Google Maps:** https://maps.google.com/?cid=196724866482370329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-quercia-b-b-abbateggio.it.html

### 17. Masseria Majella
- **id:** `cc77a4ce-4157-4d24-9c38-57325306162e`
- **source:** onboarding
- **slug:** `masseria-majella-abbateggio`
- **città:** Abbateggio
- **indirizzo:** Contrada S. Martino, 25, 65020 Abbateggio PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-majella-abbateggio
- **sito:** https://viewit.cyou/masseria-majella-6fnzl7
- **Google Maps:** https://maps.google.com/?cid=15372552385957279331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-majella-abbateggio.it.html

### 18. Sapori di Bea
- **id:** `7e386268-8276-4fea-a6a1-0121284db5bb`
- **source:** onboarding
- **slug:** `sapori-di-bea-abbateggio`
- **città:** Abbateggio
- **indirizzo:** Via Scalelle, 23, 65020 Abbateggio PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sapori-di-bea-abbateggio
- **sito:** http://www.saporidibea.it/
- **Google Maps:** https://maps.google.com/?cid=7098555068164575058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sapori-di-bea-abbateggio.it.html

### 19. Affittacamere Le Camere della Cervia
- **id:** `8881e72d-b045-47b1-9da3-fc63f60abe43`
- **source:** onboarding
- **slug:** `affittacamere-le-camere-della-cervia-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Via C. Correnti, 28, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-camere-della-cervia-abbiategrasso
- **sito:** http://www.lecameredellacervia.it/it/
- **Google Maps:** https://maps.google.com/?cid=10470468031737885072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-camere-della-cervia-abbiategrasso.it.html

### 20. Agriturismo Cascina Palazzo
- **id:** `baf28526-2622-4f8c-a610-4c7f36d94d6e`
- **source:** onboarding
- **slug:** `agriturismo-cascina-palazzo-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Via Verbano, Cascina Palazzo, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-palazzo-abbiategrasso
- **sito:** http://www.agriturismocascinapalazzo.it/
- **Google Maps:** https://maps.google.com/?cid=13624900172464216479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-palazzo-abbiategrasso.it.html

### 21. Agriturismo i Leprotti
- **id:** `11cceb7a-0bbb-4506-8004-265465647248`
- **source:** onboarding
- **slug:** `agriturismo-i-leprotti-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Str. Vicinale della Canova, snc, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-leprotti-abbiategrasso
- **sito:** https://www.leprotti.com/it/
- **Google Maps:** https://maps.google.com/?cid=7092007461025474046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-leprotti-abbiategrasso.it.html

### 22. Agriturismo La Morosina - Ristorante - Camere
- **id:** `45bb1ad4-5aa6-45bc-8094-fca9ce8436ed`
- **source:** onboarding
- **slug:** `agriturismo-la-morosina-ristorante-camere-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Via alla Cascina Morosina, 2, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-morosina-ristorante-camere-abbiategrasso
- **sito:** http://www.lamorosina.it/
- **Google Maps:** https://maps.google.com/?cid=493258505057541137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-morosina-ristorante-camere-abbiategrasso.it.html

### 23. Agriturismo Ristoro Cascina Riazzolo
- **id:** `dcda13d6-9221-46a9-93a2-5f447a7dc089`
- **source:** onboarding
- **slug:** `agriturismo-ristoro-cascina-riazzolo-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Località Riazzolo, 20080 Cascina Riazzolo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ristoro-cascina-riazzolo-abbiategrasso
- **sito:** https://www.agriturismoriazzolo.com/
- **Google Maps:** https://maps.google.com/?cid=676461525099239007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ristoro-cascina-riazzolo-abbiategrasso.it.html

### 24. B&B La Ginibissa
- **id:** `098b9064-595a-4ab2-83fe-086ee35e1606`
- **source:** onboarding
- **slug:** `b-b-la-ginibissa-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Str. Ginibissa, 13, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-ginibissa-abbiategrasso
- **sito:** http://www.laginibissa.it/
- **Google Maps:** https://maps.google.com/?cid=7449981817348060158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-ginibissa-abbiategrasso.it.html

### 25. B&B Locanda Lugagnano
- **id:** `ac56ceb2-dcdb-4daf-bb66-5de7479b764b`
- **source:** onboarding
- **slug:** `b-b-locanda-lugagnano-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Via Roma, 81, 20081 Cassinetta di Lugagnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-locanda-lugagnano-abbiategrasso
- **sito:** http://www.locandalugagnano.com/
- **Google Maps:** https://maps.google.com/?cid=9008753154195431350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-locanda-lugagnano-abbiategrasso.it.html

### 26. B&B Nel cortile
- **id:** `e33a68ae-ca2b-4ce3-ba75-c6c37f2d9d8f`
- **source:** onboarding
- **slug:** `b-b-nel-cortile-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Via Legnano, 1, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nel-cortile-abbiategrasso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6973057805332501334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nel-cortile-abbiategrasso.it.html

### 27. Cascina Poscallone
- **id:** `9d162af3-03c0-477e-bfe2-46692232c638`
- **source:** onboarding
- **slug:** `cascina-poscallone-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Via Poscallone, snc, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-poscallone-abbiategrasso
- **sito:** http://www.cascinaposcallone.it/
- **Google Maps:** https://maps.google.com/?cid=1674245572901034093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-poscallone-abbiategrasso.it.html

### 28. Cascina San Donato - Azienda agricola - Vendita diretta frutta e verdura - Fattoria Didattica
- **id:** `f7f0ea3d-45eb-4285-b953-f36cfdf5b80e`
- **source:** onboarding
- **slug:** `cascina-san-donato-azienda-agricola-vendita-dire-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Str. Chiappana, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-san-donato-azienda-agricola-vendita-dire-abbiategrasso
- **sito:** https://www.cascinasandonato.it/
- **Google Maps:** https://maps.google.com/?cid=14937430153947634544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-san-donato-azienda-agricola-vendita-dire-abbiategrasso.it.html

### 29. FARISTHA HOUSE
- **id:** `4f5f3f14-787b-48a5-988b-d645d7975805`
- **source:** onboarding
- **slug:** `faristha-house-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Via Ugo Foscolo, 9, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/faristha-house-abbiategrasso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6804383788243016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/faristha-house-abbiategrasso.it.html

### 30. La Cardinala
- **id:** `3d874551-9e2e-4194-91fa-e6cef6013d42`
- **source:** onboarding
- **slug:** `la-cardinala-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Via Volturno, 6, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cardinala-abbiategrasso
- **sito:** https://www.lacardinala.it/
- **Google Maps:** https://maps.google.com/?cid=855123841937106501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cardinala-abbiategrasso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
