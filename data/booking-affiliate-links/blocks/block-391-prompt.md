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

## Batch 391 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. FuordArno Bed & Breakfast
- **id:** `33550829-529c-4ad4-a849-57ad74959931`
- **source:** onboarding
- **slug:** `fuordarno-bed-breakfast-firenze`
- **città:** Firenze
- **indirizzo:** Lungarno Torrigiani, 3, 50125 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fuordarno-bed-breakfast-firenze
- **sito:** http://www.fuordarno.it/
- **Google Maps:** https://maps.google.com/?cid=18218640066895050133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fuordarno-bed-breakfast-firenze.it.html

### 2. Globus Urban Hotel
- **id:** `1b2f5852-7a80-4f42-b477-371f7a4642d8`
- **source:** onboarding
- **slug:** `globus-urban-hotel-firenze`
- **città:** Firenze
- **indirizzo:** Via Sant'Antonino, 38/R (red, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/globus-urban-hotel-firenze
- **sito:** https://www.globusurbanhotel.com/
- **Google Maps:** https://maps.google.com/?cid=9566416736546432314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/globus-urban-hotel-firenze.it.html

### 3. Grand Hotel Baglioni
- **id:** `7fb07152-e384-4a70-9fa8-0fd8e7abb188`
- **source:** onboarding
- **slug:** `grand-hotel-baglioni-firenze`
- **città:** Firenze
- **indirizzo:** Piazza dell'Unità Italiana, 6, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-baglioni-firenze
- **sito:** http://www.hotelbaglioni.it/
- **Google Maps:** https://maps.google.com/?cid=2203515510466207166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-baglioni-firenze.it.html

### 4. Grand Hotel Cavour
- **id:** `23e2bb7d-1f4d-4599-a2a2-85c3d6f561cd`
- **source:** onboarding
- **slug:** `grand-hotel-cavour-firenze`
- **città:** Firenze
- **indirizzo:** Via del Proconsolo, 3, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-cavour-firenze
- **sito:** https://www.hotelcavour.com/?utm_source=GoogleMyBusiness&utm_medium=referral&utm_campaign=GoogleMyBusinessCTA
- **Google Maps:** https://maps.google.com/?cid=17816936354584436268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-cavour-firenze.it.html

### 5. Grand Hotel Minerva
- **id:** `3d192f06-6a0a-4f96-b148-eeebfe5791ee`
- **source:** onboarding
- **slug:** `grand-hotel-minerva-firenze`
- **città:** Firenze
- **indirizzo:** P.za di Santa Maria Novella, 16, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-minerva-firenze
- **sito:** https://www.grandhotelminerva.com/en
- **Google Maps:** https://maps.google.com/?cid=13129985296734863008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-minerva-firenze.it.html

### 6. Hotel & Hostel 7
- **id:** `19dcde60-6a17-4022-8558-67dd0fdf28c5`
- **source:** onboarding
- **slug:** `hotel-hostel-7-firenze`
- **città:** Firenze
- **indirizzo:** Viale dei Mille, 11, 50131 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hostel-7-firenze
- **sito:** http://www.hostel7santi.com/
- **Google Maps:** https://maps.google.com/?cid=646353508854130255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hostel-7-firenze.it.html

### 7. HOTEL ABACO
- **id:** `747f15b2-23af-4746-b03a-29da6f1ecf2f`
- **source:** onboarding
- **slug:** `hotel-abaco-firenze`
- **città:** Firenze
- **indirizzo:** Via dei Banchi, 1, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-abaco-firenze
- **sito:** http://www.hotelabaco.it/
- **Google Maps:** https://maps.google.com/?cid=6496167226088244418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-abaco-firenze.it.html

### 8. Hotel Alessandra
- **id:** `fdb058b7-ac58-487a-9795-8ec97675f43f`
- **source:** onboarding
- **slug:** `hotel-alessandra-firenze`
- **città:** Firenze
- **indirizzo:** Borgo Santi Apostoli, 17, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alessandra-firenze
- **sito:** https://www.hotelalessandra.com/
- **Google Maps:** https://maps.google.com/?cid=14079602700680178988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alessandra-firenze.it.html

### 9. Hotel Alinari
- **id:** `ad6518a6-e5b5-43b2-ad86-d00f887faaac`
- **source:** onboarding
- **slug:** `hotel-alinari-firenze`
- **città:** Firenze
- **indirizzo:** Largo Fratelli Alinari, 15, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alinari-firenze
- **sito:** http://www.hotelalinari.com/
- **Google Maps:** https://maps.google.com/?cid=15852690540465839975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alinari-firenze.it.html

### 10. Hotel Art Atelier
- **id:** `863d3f66-7071-4769-975a-2c94e5b57b39`
- **source:** onboarding
- **slug:** `hotel-art-atelier-firenze`
- **città:** Firenze
- **indirizzo:** Via dell'Amorino, 20, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-art-atelier-firenze
- **sito:** http://hotelartatelier.it/
- **Google Maps:** https://maps.google.com/?cid=11973977617369262595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-art-atelier-firenze.it.html

### 11. Hotel Atlantic Palace
- **id:** `4cabc9ad-0d17-47a8-afdb-b08a79b538cb`
- **source:** onboarding
- **slug:** `hotel-atlantic-palace-firenze`
- **città:** Firenze
- **indirizzo:** Via Nazionale, 12, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-atlantic-palace-firenze
- **sito:** https://www.atlanticpalace.it/
- **Google Maps:** https://maps.google.com/?cid=10421460326561795904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-atlantic-palace-firenze.it.html

### 12. Hotel Bavaria
- **id:** `358a2a19-bd44-48b4-9247-69499af52416`
- **source:** onboarding
- **slug:** `hotel-bavaria-firenze`
- **città:** Firenze
- **indirizzo:** Borgo degli Albizi, 26, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bavaria-firenze
- **sito:** http://www.hotelbavariafirenze.it/
- **Google Maps:** https://maps.google.com/?cid=11181194884139728639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bavaria-firenze.it.html

### 13. Hotel Bella Firenze
- **id:** `fc3eecc7-991c-4078-ae5f-92d11e20ec4c`
- **source:** onboarding
- **slug:** `hotel-bella-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via degli Orti Oricellari, 32, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bella-firenze-firenze
- **sito:** http://www.hotelbellafirenze.com/
- **Google Maps:** https://maps.google.com/?cid=5598478287307569809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bella-firenze-firenze.it.html

### 14. Hotel Berna
- **id:** `03d7e198-c857-47dc-802e-2479fe78a851`
- **source:** onboarding
- **slug:** `hotel-berna-firenze`
- **città:** Firenze
- **indirizzo:** Largo Fratelli Alinari, 11, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-berna-firenze
- **sito:** https://www.hotel-berna.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=11212802643761306488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-berna-firenze.it.html

### 15. Hotel Bernini Palace
- **id:** `fb778bee-5a2e-40f2-baa4-eda93063c74d`
- **source:** onboarding
- **slug:** `hotel-bernini-palace-firenze`
- **città:** Firenze
- **indirizzo:** Piazza di S. Firenze, 29, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bernini-palace-firenze
- **sito:** http://hotelbernini.duetorrihotels.com/
- **Google Maps:** https://maps.google.com/?cid=15343157505256868356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bernini-palace-firenze.it.html

### 16. Hotel Boccaccio
- **id:** `972e1503-a4a6-4494-9161-9012d6b00402`
- **source:** onboarding
- **slug:** `hotel-boccaccio-firenze`
- **città:** Firenze
- **indirizzo:** Via della Scala, 59, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-boccaccio-firenze
- **sito:** http://www.boccacciohotel.com/
- **Google Maps:** https://maps.google.com/?cid=4042875566976351516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-boccaccio-firenze.it.html

### 17. Hotel Bologna
- **id:** `a025fc2c-e821-449e-8323-4c81c28290de`
- **source:** onboarding
- **slug:** `hotel-bologna-bagno-a-ripoli`
- **città:** Firenze
- **indirizzo:** Via Orcagna, 50, 50121 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bologna-bagno-a-ripoli
- **sito:** http://www.hotelbolognafirenze.it/
- **Google Maps:** https://maps.google.com/?cid=15212701776257891216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bologna-bagno-a-ripoli.it.html

### 18. Hotel Bonifacio
- **id:** `6d071030-3e0d-485b-b061-e191efede8f1`
- **source:** onboarding
- **slug:** `hotel-bonifacio-firenze`
- **città:** Firenze
- **indirizzo:** Via Bonifacio Lupi, 21, 50129 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bonifacio-firenze
- **sito:** http://www.hotelbonifacio.it/
- **Google Maps:** https://maps.google.com/?cid=14979700053262348178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bonifacio-firenze.it.html

### 19. Hotel Borgo
- **id:** `d20b7c28-74f8-4184-b826-66e8db1220b2`
- **source:** onboarding
- **slug:** `hotel-borgo-firenze`
- **città:** Firenze
- **indirizzo:** Borgo Ognissanti, 67, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borgo-firenze
- **sito:** http://www.hotelborgo.com/
- **Google Maps:** https://maps.google.com/?cid=3197561726606439977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borgo-firenze.it.html

### 20. Hotel Boston
- **id:** `94da9fd4-8818-470d-be42-30836682b700`
- **source:** onboarding
- **slug:** `hotel-boston-firenze`
- **città:** Firenze
- **indirizzo:** Via Guelfa, 68, 50129 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-boston-firenze
- **sito:** http://www.hotelbostonfirenze.it/
- **Google Maps:** https://maps.google.com/?cid=598074254273083025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-boston-firenze.it.html

### 21. Hotel Brooklyn
- **id:** `e3abb7b8-7ab2-48c4-8809-491e1d3f020d`
- **source:** onboarding
- **slug:** `hotel-brooklyn-firenze`
- **città:** Firenze
- **indirizzo:** Via Fiume, 8, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brooklyn-firenze
- **sito:** http://www.hotellombardi.com/
- **Google Maps:** https://maps.google.com/?cid=5924776653250696227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brooklyn-firenze.it.html

### 22. Hotel Brunelleschi
- **id:** `171740ed-4629-4e13-8570-6748de46209f`
- **source:** onboarding
- **slug:** `hotel-brunelleschi-firenze`
- **città:** Firenze
- **indirizzo:** Piazza Sant'Elisabetta 3, 50122 Firenze (FI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brunelleschi-firenze
- **sito:** https://www.hotelbrunelleschi.it/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Hotel%20Brunelleschi%20Piazza%20Sant'Elisabetta%203%2C%2050122%20Firenze%20(FI)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brunelleschi-firenze.it.html

### 23. Hotel Calimala Florence
- **id:** `4bea823e-e255-4009-a333-3134fdfc5a61`
- **source:** onboarding
- **slug:** `hotel-calimala-florence-firenze`
- **città:** Firenze
- **indirizzo:** Via dei Lamberti, 5, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-calimala-florence-firenze
- **sito:** https://www.hotelcalimala.com/?utm_source=google&utm_medium=gmb&utm_campaign=gmb_website
- **Google Maps:** https://maps.google.com/?cid=17851742637523013597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-calimala-florence-firenze.it.html

### 24. Hotel Camilla
- **id:** `2dfe3d63-f8e9-4e3c-9f43-dfe326c60cf6`
- **source:** onboarding
- **slug:** `hotel-camilla-firenze`
- **città:** Firenze
- **indirizzo:** Via de' Ginori, 18, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-camilla-firenze
- **sito:** https://www.hotelcamillafirenze.com/
- **Google Maps:** https://maps.google.com/?cid=352990074894539610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-camilla-firenze.it.html

### 25. Hotel Camilla Guelfa Firenze
- **id:** `21062542-2f26-4705-8fa6-e22e59c16045`
- **source:** onboarding
- **slug:** `hotel-camilla-guelfa-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via Guelfa, 28, 50129 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-camilla-guelfa-firenze-firenze
- **sito:** http://www.hotelcamillaguelfa.com/
- **Google Maps:** https://maps.google.com/?cid=9331422900953997761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-camilla-guelfa-firenze-firenze.it.html

### 26. Hotel Cantoria
- **id:** `a606a021-0afd-4456-adbd-05bcf1f58f0a`
- **source:** onboarding
- **slug:** `hotel-cantoria-firenze`
- **città:** Firenze
- **indirizzo:** Via Nazionale, 35, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cantoria-firenze
- **sito:** http://www.hotelcantoriafirenze.it/
- **Google Maps:** https://maps.google.com/?cid=18187536403054148058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cantoria-firenze.it.html

### 27. Hotel Cerretani Firenze - MGallery
- **id:** `21852d6a-7321-42ec-ba71-7e17524d9309`
- **source:** onboarding
- **slug:** `hotel-cerretani-firenze-mgallery-firenze`
- **città:** Firenze
- **indirizzo:** Via de' Cerretani, 68, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cerretani-firenze-mgallery-firenze
- **sito:** https://mgallery.accor.com/hotels/1539?merchantid=seo-maps-IT-1539&sourceid=aw-cen&utm_source=google+Maps&utm_medium=seo+maps&utm_campaign=seo+maps&utm_term=MGallery-Launch
- **Google Maps:** https://maps.google.com/?cid=3479735569412487744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cerretani-firenze-mgallery-firenze.it.html

### 28. Hotel City
- **id:** `3b382fe2-6cec-4a6f-8d54-493e6d913c9f`
- **source:** onboarding
- **slug:** `hotel-city-firenze`
- **città:** Firenze
- **indirizzo:** Via Sant'Antonino, 18, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-city-firenze
- **sito:** http://www.hotelcity.net/
- **Google Maps:** https://maps.google.com/?cid=1837816324550225812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-city-firenze.it.html

### 29. Hotel Collodi Firenze
- **id:** `a9b004a6-0484-47cc-887b-ef37baeffdd7`
- **source:** onboarding
- **slug:** `hotel-collodi-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via Taddea, 6, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-collodi-firenze-firenze
- **sito:** http://www.hotelcollodi.com/
- **Google Maps:** https://maps.google.com/?cid=6636576534646279587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-collodi-firenze-firenze.it.html

### 30. Hotel Cosimo de' Medici-Firenze
- **id:** `108a3133-1b4d-4392-ad23-40d61d0bfb42`
- **source:** onboarding
- **slug:** `hotel-cosimo-de-medici-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Largo Fratelli Alinari, 15, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cosimo-de-medici-firenze-firenze
- **sito:** http://www.cosimodemedici.com/
- **Google Maps:** https://maps.google.com/?cid=280364860420186604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cosimo-de-medici-firenze-firenze.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
