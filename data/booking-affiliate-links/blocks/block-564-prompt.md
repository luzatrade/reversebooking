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

## Batch 564 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. la giara b&b
- **id:** `294cfa39-919a-4811-9b78-fc7d993764c1`
- **source:** onboarding
- **slug:** `la-giara-b-b-san-demetrio-corone`
- **città:** San Demetrio Corone
- **indirizzo:** Via Caminona, 70, 87069 San Demetrio Corone CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-giara-b-b-san-demetrio-corone
- **sito:** http://www.lagiarabb.it/la-struttura/
- **Google Maps:** https://maps.google.com/?cid=15323127041396060368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-giara-b-b-san-demetrio-corone.it.html

### 2. Casa Didé Hotel Location
- **id:** `c89feaa8-8d6b-4ced-b3c8-6abbec11a3b0`
- **source:** onboarding
- **slug:** `casa-dide-hotel-location-san-didero`
- **città:** San Didero
- **indirizzo:** Via A. Abegg, 16, 10050 San Didero TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dide-hotel-location-san-didero
- **sito:** http://www.casadide.it/
- **Google Maps:** https://maps.google.com/?cid=11430425790881693441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dide-hotel-location-san-didero.it.html

### 3. Il Baraccone Resort
- **id:** `58f0aed6-ec6b-4547-a3a3-fc52263ad43f`
- **source:** onboarding
- **slug:** `il-baraccone-resort-san-didero`
- **città:** San Didero
- **indirizzo:** Località Baraccone, 7/A, 10050 San Didero TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-baraccone-resort-san-didero
- **sito:** https://www.ilbaracconeresort.it/
- **Google Maps:** https://maps.google.com/?cid=3505393169824985656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-baraccone-resort-san-didero.it.html

### 4. AN Hotel Milano San Donato
- **id:** `f7546b2e-6a53-4263-96a4-76f0db83a6dd`
- **source:** onboarding
- **slug:** `an-hotel-milano-san-donato-bascap`
- **città:** San Donato Milanese
- **indirizzo:** Via Milano, 2, 20097 San Donato Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/an-hotel-milano-san-donato-bascap
- **sito:** https://an-hotels.com/strutture/an-hotel-milano-san-donato/
- **Google Maps:** https://maps.google.com/?cid=3154883436975281292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/an-hotel-milano-san-donato-bascap.it.html

### 5. Albergo L'Usignolo
- **id:** `02441ef2-4c2f-460a-a332-b2e73cace912`
- **source:** onboarding
- **slug:** `albergo-l-usignolo-cairano`
- **città:** San Fele
- **indirizzo:** Via Tommaso Patrissi, 1, 85020 San Fele PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-l-usignolo-cairano
- **sito:** https://www.tripadvisor.ch/Hotel_Review-g2287576-d4892314-Reviews-L_Usignolo-San_Fele_Province_of_Potenza_Basilicata.html
- **Google Maps:** https://maps.google.com/?cid=9066314333799801331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-l-usignolo-cairano.it.html

### 6. Charming GEA
- **id:** `0a3119f6-ac16-47fb-a174-f1d6a37cb9db`
- **source:** onboarding
- **slug:** `charming-gea-acerra`
- **città:** San Felice a Cancello
- **indirizzo:** Via Coste, 41, 81027 San Felice a Cancello CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/charming-gea-acerra
- **sito:** https://recommendedbyali.com/charming-gea-italy
- **Google Maps:** https://maps.google.com/?cid=7140299577914475730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/charming-gea-acerra.it.html

### 7. MAISON 464
- **id:** `b31cfb5a-5ede-4bc4-8dac-612bf8a7ff63`
- **source:** onboarding
- **slug:** `maison-464-acerra`
- **città:** San Felice a Cancello
- **indirizzo:** Via Napoli, 464, 81027 San Felice a Cancello CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-464-acerra
- **sito:** https://stayo.eu/maison-464-san-felice-a-cancello/
- **Google Maps:** https://maps.google.com/?cid=12773397853550820490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-464-acerra.it.html

### 8. Hotel Alla Sorgente
- **id:** `78e4a18e-8228-40ca-b6b1-8e92b41b9711`
- **source:** onboarding
- **slug:** `hotel-alla-sorgente-san-felice-del-benaco`
- **città:** San Felice del Benaco
- **indirizzo:** Via Zublino, 20, 25010 San Felice del Benaco BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alla-sorgente-san-felice-del-benaco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5913342992647151107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alla-sorgente-san-felice-del-benaco.it.html

### 9. hotel appartamenti camere via onorio ferraresi
- **id:** `3820c1f5-2abe-4f91-b08a-29c2a40a55ba`
- **source:** onboarding
- **slug:** `hotel-appartamenti-camere-via-onorio-ferraresi-san-felice-sul-panaro`
- **città:** San Felice sul Panaro
- **indirizzo:** Via O. Ferraresi, 12, 41038 San Felice sul Panaro MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-appartamenti-camere-via-onorio-ferraresi-san-felice-sul-panaro
- **sito:** https://www.bed-and-breakfast.it/it/emilia-romagna/appartamento-ferraresi-san-felice-sul-panaro/68368?NumberRooms=1&NumberPeople=2&Children=
- **Google Maps:** https://maps.google.com/?cid=2978212425490981217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-appartamenti-camere-via-onorio-ferraresi-san-felice-sul-panaro.it.html

### 10. B & B Villa dei Calchi
- **id:** `3403dadf-a47a-449a-9f32-0681b9baaad5`
- **source:** onboarding
- **slug:** `b-b-villa-dei-calchi-san-felice-sul-panaro`
- **città:** San Felice Sul Panaro
- **indirizzo:** Via degli Estensi, 474, 41038 San Felice Sul Panaro MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-dei-calchi-san-felice-sul-panaro
- **sito:** http://www.villadeicalchi.it/
- **Google Maps:** https://maps.google.com/?cid=4430860119160184868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-dei-calchi-san-felice-sul-panaro.it.html

### 11. Hotel Luna
- **id:** `10fd9f2e-2f28-4e96-97bf-4cb672b4911d`
- **source:** onboarding
- **slug:** `hotel-luna-san-felice-sul-panaro`
- **città:** San Felice Sul Panaro
- **indirizzo:** Via dell' Olmone, 516, 41038 San Felice Sul Panaro MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-luna-san-felice-sul-panaro
- **sito:** https://www.hotelluna-mo.it/
- **Google Maps:** https://maps.google.com/?cid=5980806016268662682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-luna-san-felice-sul-panaro.it.html

### 12. Hotel Polo
- **id:** `db3500a4-7627-4132-bf0c-dfee08baa446`
- **source:** onboarding
- **slug:** `hotel-polo-san-felice-sul-panaro`
- **città:** San Felice Sul Panaro
- **indirizzo:** Via Perossaro, 1466, 41038 San Felice Sul Panaro MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-polo-san-felice-sul-panaro
- **sito:** http://www.hotelpolomapega.com/
- **Google Maps:** https://maps.google.com/?cid=6200463605823310428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-polo-san-felice-sul-panaro.it.html

### 13. Hotel & Village La Porta Del Sole
- **id:** `501878bf-01b5-40a1-8f60-55abb4193efb`
- **source:** onboarding
- **slug:** `hotel-village-la-porta-del-sole-san-ferdinando`
- **città:** San Ferdinando
- **indirizzo:** Via Boccaccio, 89026 San Ferdinando RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-village-la-porta-del-sole-san-ferdinando
- **sito:** https://www.laportadelsole.it/
- **Google Maps:** https://maps.google.com/?cid=11663617759421705002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-village-la-porta-del-sole-san-ferdinando.it.html

### 14. Residence Santa Barbara
- **id:** `f2078d99-9287-40e9-b0fc-19e38871cac0`
- **source:** onboarding
- **slug:** `residence-santa-barbara-san-ferdinando`
- **città:** San Ferdinando
- **indirizzo:** Viale Autonomia, 56, 89026 San Ferdinando RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-santa-barbara-san-ferdinando
- **sito:** http://www.residencesantabarbara.it/
- **Google Maps:** https://maps.google.com/?cid=17215925114599861884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-santa-barbara-san-ferdinando.it.html

### 15. Sweet Home B&B San Ferdinando
- **id:** `3131de0e-0d98-4dbc-975f-cdf38283995f`
- **source:** onboarding
- **slug:** `sweet-home-b-b-san-ferdinando-san-ferdinando`
- **città:** San Ferdinando
- **indirizzo:** Via Provinciale Est, 9a, 89026 San Ferdinando RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sweet-home-b-b-san-ferdinando-san-ferdinando
- **sito:** https://www.sweethomebb.it/
- **Google Maps:** https://maps.google.com/?cid=15312784994654402911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sweet-home-b-b-san-ferdinando-san-ferdinando.it.html

### 16. Sweet House
- **id:** `81ee2c12-5484-41a7-a3ef-5ddfe353bc0d`
- **source:** onboarding
- **slug:** `sweet-house-san-fermo-della-battaglia`
- **città:** San Fermo della Battaglia
- **indirizzo:** V. Sarfatti, 3, 22042 San Fermo della Battaglia CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sweet-house-san-fermo-della-battaglia
- **sito:** https://www.facebook.com/Sweethousecomo
- **Google Maps:** https://maps.google.com/?cid=4511221401903120484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sweet-house-san-fermo-della-battaglia.it.html

### 17. Tenuta Ronco Regio
- **id:** `112ce294-bf1e-4c84-aef6-5ee4d3b4cdb0`
- **source:** onboarding
- **slug:** `tenuta-ronco-regio-san-fermo-della-battaglia`
- **città:** San Fermo della Battaglia
- **indirizzo:** solo 8 Km da Como Centro, Via Roncoreggio, 1, 22042 San Fermo della Battaglia CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-ronco-regio-san-fermo-della-battaglia
- **sito:** http://www.tenutaroncoregio.it/
- **Google Maps:** https://maps.google.com/?cid=4924517105894053631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-ronco-regio-san-fermo-della-battaglia.it.html

### 18. Hotel Torre Del Duca (Nuova Gestione)
- **id:** `93e46248-87e0-44c8-868b-1780a8d3c437`
- **source:** onboarding
- **slug:** `hotel-torre-del-duca-nuova-gestione-san-floro`
- **città:** San Floro
- **indirizzo:** Viale della Legalità, 52, 88021 San Floro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torre-del-duca-nuova-gestione-san-floro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1359471173702519810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torre-del-duca-nuova-gestione-san-floro.it.html

### 19. Dimora B&B
- **id:** `bd39e51b-3f6a-4957-aebf-1e8300bd2dd3`
- **source:** onboarding
- **slug:** `dimora-b-b-baradili`
- **città:** San Gavino Monreale
- **indirizzo:** P.za C. Battisti, 29, 09037 San Gavino Monreale VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-b-b-baradili
- **sito:** http://www.dimorabnb.it/
- **Google Maps:** https://maps.google.com/?cid=13240739592628706059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-b-b-baradili.it.html

### 20. La casa di Armando
- **id:** `cb149847-f804-47dc-ace7-df4225fea7f0`
- **source:** onboarding
- **slug:** `la-casa-di-armando-san-gemini`
- **città:** San Gemini
- **indirizzo:** Località Pardo, 1C, 05029 San Gemini TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-armando-san-gemini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11231446131454208196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-armando-san-gemini.it.html

### 21. Lapietra_hotelescapes
- **id:** `ccd89658-27d5-41a6-9a54-c292af38fc89`
- **source:** onboarding
- **slug:** `lapietra-hotelescapes-baiano`
- **città:** San Gennaro Vesuviano
- **indirizzo:** Via Nuova Saviano, 157, 80040 San Gennaro Vesuviano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lapietra-hotelescapes-baiano
- **sito:** https://www.booking.com/hotel/it/lapietra-hotelescapes.it.html?aid=376372;label=it-5Srxg0e1twJI_ryrey2UnQS267778030993%3Apl%3Ata%3Ap1%3Ap22.563.000%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1008765%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YVcLb15uXY9drDRMbmnr9EE;sid=0447019f810a20e892d75053d85e362c;dest_id=898;dest_type=region;dist=0;group_adults=2;group_children=0;hapos=1;hpos=1;no_rooms=1;req_adults=2;req_children=0;room1=A%2CA;sb_price_type=total;sr_order=popularity;srepoch=1646391289;srpvid=a29a4cbbf7ce048e;type=total;ucfs=1&#tab-main
- **Google Maps:** https://maps.google.com/?cid=11275905416593061787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lapietra-hotelescapes-baiano.it.html

### 22. Affita camere La casa di Ines San Gimignano
- **id:** `7a576e92-0965-42f5-924d-43138bb847f4`
- **source:** onboarding
- **slug:** `affita-camere-la-casa-di-ines-san-gimignano-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via delle Romite, 2, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affita-camere-la-casa-di-ines-san-gimignano-san-gimignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10075847556390195433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affita-camere-la-casa-di-ines-san-gimignano-san-gimignano.it.html

### 23. Antico Borgo Il Cardino
- **id:** `a5edfa59-1abe-4466-a40d-7b5f868a38c4`
- **source:** onboarding
- **slug:** `antico-borgo-il-cardino-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Località il Cardino, 35, 53030 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-il-cardino-san-gimignano
- **sito:** http://www.ilcardino.it/
- **Google Maps:** https://maps.google.com/?cid=18213764294051732333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-il-cardino-san-gimignano.it.html

### 24. Bed and Breakfast Il Fienile
- **id:** `a0aa25dd-f3f2-41a3-8727-96432b56bf3d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-fienile-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via Vecchia per Poggibonsi, Località Casa Nera, 1, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-fienile-san-gimignano
- **sito:** https://www.bebilfienile.it/
- **Google Maps:** https://maps.google.com/?cid=8436551522200923247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-fienile-san-gimignano.it.html

### 25. Casa da Rosetta
- **id:** `98b9b271-acc2-432a-8fd9-eb392531aaf9`
- **source:** onboarding
- **slug:** `casa-da-rosetta-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via delle Romite, 15/21/25, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-da-rosetta-san-gimignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12603220262578268562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-da-rosetta-san-gimignano.it.html

### 26. Casa Ollie
- **id:** `ab8c464f-02a8-4e5d-bcab-0471aa918e32`
- **source:** onboarding
- **slug:** `casa-ollie-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Località Pugiano, n16, 53037 Castel San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ollie-san-gimignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6481630037173430691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ollie-san-gimignano.it.html

### 27. Duccio Nacci Rooms-guest house
- **id:** `04c958be-f751-4524-a420-71c1dd1029f2`
- **source:** onboarding
- **slug:** `duccio-nacci-rooms-guest-house-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via S. Stefano, 6, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/duccio-nacci-rooms-guest-house-san-gimignano
- **sito:** https://duccionaccirooms.it/
- **Google Maps:** https://maps.google.com/?cid=3497487237180723518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/duccio-nacci-rooms-guest-house-san-gimignano.it.html

### 28. Hotel Bel Soggiorno
- **id:** `bf8d211a-7447-46d3-8e05-8e639bce82f6`
- **source:** onboarding
- **slug:** `hotel-bel-soggiorno-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via S. Giovanni, 91, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bel-soggiorno-san-gimignano
- **sito:** https://hotelbelsoggiorno.it/
- **Google Maps:** https://maps.google.com/?cid=10492133650805423145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bel-soggiorno-san-gimignano.it.html

### 29. Hotel Da Graziano - San Gimignano
- **id:** `8f3643ed-abd7-4fbf-bd88-267eb3cbca20`
- **source:** onboarding
- **slug:** `hotel-da-graziano-san-gimignano-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via Giacomo Matteotti, 39/A, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-da-graziano-san-gimignano-san-gimignano
- **sito:** https://www.hoteldagraziano.it/
- **Google Maps:** https://maps.google.com/?cid=6060564498536476885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-da-graziano-san-gimignano-san-gimignano.it.html

### 30. Hotel la Cisterna
- **id:** `76017be2-e333-4836-8f62-0ceb27eec1dc`
- **source:** onboarding
- **slug:** `hotel-la-cisterna-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Piazza Della Cisterna, 23, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-cisterna-san-gimignano
- **sito:** http://www.hotelcisterna.it/
- **Google Maps:** https://maps.google.com/?cid=3335942188661951551&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-cisterna-san-gimignano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
