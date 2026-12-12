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

## Batch 332 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Aria di Mare - Pollina,Sicilia
- **id:** `cb8aa3a9-dad3-4a0c-9ed8-99c998967d2f`
- **source:** onboarding
- **slug:** `b-b-aria-di-mare-pollina-sicilia-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Via Camillo Benso Conte di Cavour, 46, 90010 Finale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aria-di-mare-pollina-sicilia-castelbuono
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6008737233948665667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aria-di-mare-pollina-sicilia-castelbuono.it.html

### 2. B&B Panorama
- **id:** `03bbe441-4642-4da3-9be7-c7e41094e3a8`
- **source:** onboarding
- **slug:** `b-b-panorama-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Via Isnello, 34, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-panorama-castelbuono
- **sito:** http://www.bbcastelbuono.com/
- **Google Maps:** https://maps.google.com/?cid=680953050745979325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-panorama-castelbuono.it.html

### 3. B&B Porta Delle Madonie
- **id:** `d7c85bd8-7305-44bb-a6fc-afbd2bceab59`
- **source:** onboarding
- **slug:** `b-b-porta-delle-madonie-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Piazzetta del Popolo, 3, 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-porta-delle-madonie-castelbuono
- **sito:** http://www.bbportadellemadonie.it/
- **Google Maps:** https://maps.google.com/?cid=1601562735171581977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-porta-delle-madonie-castelbuono.it.html

### 4. B&B TULIP LOTUS CASTELBUONO
- **id:** `a7fc9932-b077-48e4-a1d6-5b17e8566b3a`
- **source:** onboarding
- **slug:** `b-b-tulip-lotus-castelbuono-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Via Roma, 18, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tulip-lotus-castelbuono-castelbuono
- **sito:** http://www.bbtuliplotus.it/
- **Google Maps:** https://maps.google.com/?cid=3777470744158294855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tulip-lotus-castelbuono-castelbuono.it.html

### 5. B&B Villa Letizia
- **id:** `96666f08-a025-4e70-93f3-d088b0e3690e`
- **source:** onboarding
- **slug:** `b-b-villa-letizia-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Via Isnello, snc, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-letizia-castelbuono
- **sito:** http://www.bebvillaletizia.it/
- **Google Maps:** https://maps.google.com/?cid=16155533728404234847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-letizia-castelbuono.it.html

### 6. B&B Villa Letizia Inn
- **id:** `f52bbd3c-cf45-4281-8797-74a794d17ac0`
- **source:** onboarding
- **slug:** `b-b-villa-letizia-inn-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Via Giuseppe Mazzini, 7, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-letizia-inn-castelbuono
- **sito:** http://www.bebvillaletizia.it/
- **Google Maps:** https://maps.google.com/?cid=5306427701546338643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-letizia-inn-castelbuono.it.html

### 7. Casa Mare e Monti Castelbuono
- **id:** `c89c5430-94bb-4aa6-9a94-c96e0c7813cb`
- **source:** onboarding
- **slug:** `casa-mare-e-monti-castelbuono-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Via Padre Giuseppe Puglisi, 19, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-mare-e-monti-castelbuono-castelbuono
- **sito:** http://casa-mare-e-monti-castelbuono.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=12953589047941355103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-mare-e-monti-castelbuono-castelbuono.it.html

### 8. Casa sul corso
- **id:** `f90ed59d-4442-4bbb-8402-c456973bc887`
- **source:** onboarding
- **slug:** `casa-sul-corso-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Via Turrisi, 6, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-sul-corso-castelbuono
- **sito:** http://casa-sul-corso.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=14881918807982445752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-sul-corso-castelbuono.it.html

### 9. Grand Garage
- **id:** `3e3d5081-c516-4d9e-9feb-d36d5e403648`
- **source:** onboarding
- **slug:** `grand-garage-castelbuono`
- **città:** Castelbuono
- **indirizzo:** V. Dante Alighieri, 24, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-garage-castelbuono
- **sito:** http://grand-garage.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=16539688959371647746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-garage-castelbuono.it.html

### 10. Hotel Ristorante alle Querce
- **id:** `aedfa29f-ffbf-4e1f-8dfa-e2c9a93f68c1`
- **source:** onboarding
- **slug:** `hotel-ristorante-alle-querce-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Contrada Mandrazze, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-alle-querce-castelbuono
- **sito:** http://www.allequercehotel.it/
- **Google Maps:** https://maps.google.com/?cid=462070416262359209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-alle-querce-castelbuono.it.html

### 11. Le colonne
- **id:** `97c6ea98-fc98-452a-8325-9fd5053b441b`
- **source:** onboarding
- **slug:** `le-colonne-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Via Mario Levante, 9, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-colonne-castelbuono
- **sito:** http://le-colonne.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=11387224598721041914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-colonne-castelbuono.it.html

### 12. Olinad rooms
- **id:** `d73a6b38-4b32-47ee-b20d-7807ca7b5dd8`
- **source:** onboarding
- **slug:** `olinad-rooms-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Via G. Guzzio, 36, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/olinad-rooms-castelbuono
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12338206439397176258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/olinad-rooms-castelbuono.it.html

### 13. Paradiso delle Madonie Hotel
- **id:** `255bf5b7-c809-4d3f-b8dc-d9039a28df8e`
- **source:** onboarding
- **slug:** `paradiso-delle-madonie-hotel-castelbuono`
- **città:** Castelbuono
- **indirizzo:** V. Dante Alighieri, 82, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paradiso-delle-madonie-hotel-castelbuono
- **sito:** https://www.paradisodellemadonie.it/
- **Google Maps:** https://maps.google.com/?cid=14245263190972298505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paradiso-delle-madonie-hotel-castelbuono.it.html

### 14. Stanze in Casa Castiglia Castelbuono
- **id:** `c771f6f0-8aa3-45a1-8d8b-f52f8c0fabd2`
- **source:** onboarding
- **slug:** `stanze-in-casa-castiglia-castelbuono-castelbuono`
- **città:** Castelbuono
- **indirizzo:** 37.94580023270191, 14.070480149698705, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stanze-in-casa-castiglia-castelbuono-castelbuono
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13343966408666303995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stanze-in-casa-castiglia-castelbuono-castelbuono.it.html

### 15. VILLAROSE
- **id:** `34d47aa0-76b5-4fbf-aec3-0681956c9fe2`
- **source:** onboarding
- **slug:** `villarose-castelbuono`
- **città:** Castelbuono
- **indirizzo:** CONTRADA CONIGLIERA SNC, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villarose-castelbuono
- **sito:** https://review-hotel-stay.com/villarose-italy
- **Google Maps:** https://maps.google.com/?cid=6504799224070870579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villarose-castelbuono.it.html

### 16. Il Casolare degli Alburni
- **id:** `5f6bc4f9-c41d-43cf-8219-339e402b3394`
- **source:** onboarding
- **slug:** `il-casolare-degli-alburni-castelcivita`
- **città:** Castelcivita
- **indirizzo:** Contrada Serra, 84020 Castelcivita SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casolare-degli-alburni-castelcivita
- **sito:** http://www.ilcasolaredeglialburni.it/
- **Google Maps:** https://maps.google.com/?cid=4944640937821790512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casolare-degli-alburni-castelcivita.it.html

### 17. L'Antico Casolare
- **id:** `9a013708-9d37-4a03-975c-ccee5045835e`
- **source:** onboarding
- **slug:** `l-antico-casolare-castelcivita`
- **città:** Castelcivita
- **indirizzo:** contrada suvero, 84020 Castelcivita SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-casolare-castelcivita
- **sito:** https://travellingmark.com/agriturismo-l-39-antico-casolare-italy
- **Google Maps:** https://maps.google.com/?cid=6643180591797475293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-casolare-castelcivita.it.html

### 18. Albergo Casetta Bianca
- **id:** `f68d40de-c853-4915-8346-d03f2c7651b2`
- **source:** onboarding
- **slug:** `albergo-casetta-bianca-casteldaccia`
- **città:** Casteldaccia
- **indirizzo:** Via Enrico Alliata, 83, 90014 Casteldaccia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-casetta-bianca-casteldaccia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9360397405633718585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-casetta-bianca-casteldaccia.it.html

### 19. B&B A casa dell'artista
- **id:** `b4753fdb-5526-4985-958d-08a33960ca10`
- **source:** onboarding
- **slug:** `b-b-a-casa-dell-artista-casteldaccia`
- **città:** Casteldaccia
- **indirizzo:** Via Trapani, 19, 90014 Casteldaccia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-dell-artista-casteldaccia
- **sito:** https://www.facebook.com/acasadellartista
- **Google Maps:** https://maps.google.com/?cid=1114356791094179194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-dell-artista-casteldaccia.it.html

### 20. Blue Life, sea-luxury rooms
- **id:** `a311a8fc-5d32-4be4-b448-b4d22717a61f`
- **source:** onboarding
- **slug:** `blue-life-sea-luxury-rooms-casteldaccia`
- **città:** Casteldaccia
- **indirizzo:** SS 113 Settentrionale Sicula, 138, 90014 Casteldaccia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blue-life-sea-luxury-rooms-casteldaccia
- **sito:** https://bluelife.beddy.io/#/(beddy:home)?lang=it
- **Google Maps:** https://maps.google.com/?cid=14678820063305253268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blue-life-sea-luxury-rooms-casteldaccia.it.html

### 21. Casi Javuti
- **id:** `f30db1f3-0527-490d-ba6b-46400341d980`
- **source:** onboarding
- **slug:** `casi-javuti-casteldaccia`
- **città:** Casteldaccia
- **indirizzo:** 90014 Casteldaccia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casi-javuti-casteldaccia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3032588012229740865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casi-javuti-casteldaccia.it.html

### 22. Isabella House
- **id:** `36fa3012-417f-4b39-b62d-aaca05e8bd23`
- **source:** onboarding
- **slug:** `isabella-house-casteldaccia`
- **città:** Casteldaccia
- **indirizzo:** Via Pietro Nenni, 9/C, 90014 Casteldaccia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/isabella-house-casteldaccia
- **sito:** https://the-hotel-check.com/isabella-house-casteldaccia123-italy
- **Google Maps:** https://maps.google.com/?cid=17787733197441001324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/isabella-house-casteldaccia.it.html

### 23. Luxury Boutique Hotel Blue Island Villa Caterina
- **id:** `0a17a775-f01d-4ea7-b6f2-dedbd6e79eb8`
- **source:** onboarding
- **slug:** `luxury-boutique-hotel-blue-island-villa-caterina-casteldaccia`
- **città:** Casteldaccia
- **indirizzo:** Viale Kennedy, 40, 90014 Casteldaccia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-boutique-hotel-blue-island-villa-caterina-casteldaccia
- **sito:** http://www.blueislandvillacaterina.com/
- **Google Maps:** https://maps.google.com/?cid=6094240575724780482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-boutique-hotel-blue-island-villa-caterina-casteldaccia.it.html

### 24. Namuri Rooms & Suites Sicily - Casa Vacanze - Casteldaccia
- **id:** `874efea0-6c24-4586-8607-6f888b91ca5d`
- **source:** onboarding
- **slug:** `namuri-rooms-suites-sicily-casa-vacanze-castelda-casteldaccia`
- **città:** Casteldaccia
- **indirizzo:** Via S. Giuseppe, 68, 90014 Casteldaccia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/namuri-rooms-suites-sicily-casa-vacanze-castelda-casteldaccia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3507368943196842481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/namuri-rooms-suites-sicily-casa-vacanze-castelda-casteldaccia.it.html

### 25. Solus B&B
- **id:** `5d520e41-d462-4d56-b709-3da2fb29934d`
- **source:** onboarding
- **slug:** `solus-b-b-casteldaccia`
- **città:** Casteldaccia
- **indirizzo:** via della rotonda, 2, 90014 Casteldaccia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/solus-b-b-casteldaccia
- **sito:** http://www.solusbnb.com/
- **Google Maps:** https://maps.google.com/?cid=5362983503734723048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/solus-b-b-casteldaccia.it.html

### 26. Vile in Palermo
- **id:** `3ff10c08-221e-473a-8436-76e1f72e7389`
- **source:** onboarding
- **slug:** `vile-in-palermo-casteldaccia`
- **città:** Casteldaccia
- **indirizzo:** SS 113 Settentrionale Sicula, 70, 90014 Casteldaccia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vile-in-palermo-casteldaccia
- **sito:** https://www.villeinpalermo.com/
- **Google Maps:** https://maps.google.com/?cid=16674617871135474649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vile-in-palermo-casteldaccia.it.html

### 27. Il Borgo Casteldelci
- **id:** `801d398f-1d30-4e59-8a70-2af8889f965b`
- **source:** onboarding
- **slug:** `il-borgo-casteldelci-badia-tedalda`
- **città:** Casteldelci
- **indirizzo:** Via Castello, 6, 47861 Casteldelci RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-casteldelci-badia-tedalda
- **sito:** https://www.ilborgocasteldelci.com/
- **Google Maps:** https://maps.google.com/?cid=12960116353598238759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-casteldelci-badia-tedalda.it.html

### 28. Il Mulino Delle Fucine' Di Giordanino Katia
- **id:** `6936d5b1-3ea6-437d-928a-fe4a8786ab88`
- **source:** onboarding
- **slug:** `il-mulino-delle-fucine-di-giordanino-katia-casteldelfino`
- **città:** Casteldelfino
- **indirizzo:** Via Bellino, 20, 12020 Casteldelfino CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mulino-delle-fucine-di-giordanino-katia-casteldelfino
- **sito:** https://www.ilmulinodellefucine.it/
- **Google Maps:** https://maps.google.com/?cid=886532082587099734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mulino-delle-fucine-di-giordanino-katia-casteldelfino.it.html

### 29. Ostello Castello Mina della Scala
- **id:** `e10166f9-2750-4f2b-8632-51506b742e59`
- **source:** onboarding
- **slug:** `ostello-castello-mina-della-scala-casteldidone`
- **città:** Casteldidone
- **indirizzo:** Via Eugenio Montale, 2/10, 26030 Casteldidone CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-castello-mina-della-scala-casteldidone
- **sito:** https://www.castellominadellascala.net/dormire
- **Google Maps:** https://maps.google.com/?cid=1575847837195333976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-castello-mina-della-scala-casteldidone.it.html

### 30. Klass Hotel
- **id:** `5b31ea07-2132-41a4-9eea-44c0c5a1cfc4`
- **source:** onboarding
- **slug:** `klass-hotel-castelfidardo`
- **città:** Castelfidardo
- **indirizzo:** SS16, 16, 60022 Castelfidardo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/klass-hotel-castelfidardo
- **sito:** http://www.klasshotel.it/
- **Google Maps:** https://maps.google.com/?cid=18068550211187199414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/klass-hotel-castelfidardo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
