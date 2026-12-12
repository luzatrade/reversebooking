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

## Batch 448 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Trattoria da Toi
- **id:** `4dcbbebe-0750-44ff-8f38-940d4c19946a`
- **source:** onboarding
- **slug:** `trattoria-da-toi-marostica`
- **città:** Marostica
- **indirizzo:** Via Sisemol, 38, 36063 Marostica VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-da-toi-marostica
- **sito:** http://www.trattoriadatoi.it/
- **Google Maps:** https://maps.google.com/?cid=15021400721303079031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-da-toi-marostica.it.html

### 2. Agriturismo S'Aranada
- **id:** `b637bb1e-4595-4d59-9a62-b8d9b66b131e`
- **source:** onboarding
- **slug:** `agriturismo-s-aranada-marrubiu`
- **città:** Marrubiu
- **indirizzo:** Via Gioberti, 09094 Marrubiu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-s-aranada-marrubiu
- **sito:** http://saranadamarrubiu.com.es//
- **Google Maps:** https://maps.google.com/?cid=307406221177179645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-s-aranada-marrubiu.it.html

### 3. B&B La Vecchia Dimora
- **id:** `2eb3b5f8-eca6-4a9c-b4c2-f6aa2cecc3a8`
- **source:** onboarding
- **slug:** `b-b-la-vecchia-dimora-marrubiu`
- **città:** Marrubiu
- **indirizzo:** Via Piave, 2, 09094 Marrubiu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-vecchia-dimora-marrubiu
- **sito:** https://www.facebook.com/lavecchiadimora
- **Google Maps:** https://maps.google.com/?cid=1564196543007426508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-vecchia-dimora-marrubiu.it.html

### 4. Il Vecchio Oliveto Bed & Breakfast
- **id:** `22612c1c-1ca4-4797-a7fa-110aba509882`
- **source:** onboarding
- **slug:** `il-vecchio-oliveto-bed-breakfast-marrubiu`
- **città:** Marrubiu
- **indirizzo:** Is Bangius, 09094 Marrubiu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vecchio-oliveto-bed-breakfast-marrubiu
- **sito:** https://www.hotelscheck-in.com/ilvecchioolivetobnbitaly/it/
- **Google Maps:** https://maps.google.com/?cid=14518272390434183124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vecchio-oliveto-bed-breakfast-marrubiu.it.html

### 5. Abbadia Borgo Del Sole
- **id:** `0bc6a53b-4973-4dd3-81f3-5dec658c0bf5`
- **source:** onboarding
- **slug:** `abbadia-borgo-del-sole-bistagno`
- **città:** Marsaglia
- **indirizzo:** Strada Sant'Antonio 24 Località Abba, 12060 Marsaglia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abbadia-borgo-del-sole-bistagno
- **sito:** http://www.borgodelsole.it/
- **Google Maps:** https://maps.google.com/?cid=8922473330000763947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abbadia-borgo-del-sole-bistagno.it.html

### 6. Baitan - Custom Experience Hotel
- **id:** `3dcf1ff2-80c8-4090-ae0f-f2e041691e54`
- **source:** onboarding
- **slug:** `baitan-custom-experience-hotel-marsala`
- **città:** Marsala
- **indirizzo:** Contrada Spagnola, 337/D Bis, 91025 Marsala TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baitan-custom-experience-hotel-marsala
- **sito:** https://www.baitanhotel.com/
- **Google Maps:** https://maps.google.com/?cid=7241922862670645419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baitan-custom-experience-hotel-marsala.it.html

### 7. Agriturismo Santa Maria
- **id:** `0f03ac96-0382-4a67-8d16-5536f896907c`
- **source:** onboarding
- **slug:** `agriturismo-santa-maria-marta`
- **città:** Marta
- **indirizzo:** Via Santa Maria, 01010 Marta VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-santa-maria-marta
- **sito:** https://www.agriturismosantamaria.info/
- **Google Maps:** https://maps.google.com/?cid=1312342142546167437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-santa-maria-marta.it.html

### 8. B&b La Barabbata
- **id:** `a68d0c87-7489-4c43-a67c-240d98535a55`
- **source:** onboarding
- **slug:** `b-b-la-barabbata-marta`
- **città:** Marta
- **indirizzo:** Via Papa Callisto III, 48, 01010 Marta VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-barabbata-marta
- **sito:** https://labarabbata.it/
- **Google Maps:** https://maps.google.com/?cid=16926241327993388881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-barabbata-marta.it.html

### 9. BED & BREAKFAST AL PORTO
- **id:** `8b5360b0-1122-4b45-a040-95bd6840806a`
- **source:** onboarding
- **slug:** `bed-breakfast-al-porto-marta`
- **città:** Marta
- **indirizzo:** Via Antonio Gramsci, 8, 01010 Marta VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-al-porto-marta
- **sito:** https://beb.it/alportomarta
- **Google Maps:** https://maps.google.com/?cid=14172934930227734238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-al-porto-marta.it.html

### 10. Les Petites Maisons
- **id:** `42a74604-6c91-46b2-a213-642953e5f745`
- **source:** onboarding
- **slug:** `les-petites-maisons-marta`
- **città:** Marta
- **indirizzo:** Via Nino Bixio, 21, 01010 Marta VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/les-petites-maisons-marta
- **sito:** https://www.facebook.com/lespetitesmaisonsmarta
- **Google Maps:** https://maps.google.com/?cid=10697654589369015977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/les-petites-maisons-marta.it.html

### 11. Ristorante Albergo da Otello Poleggi Sas
- **id:** `e5514868-b5b5-4c39-a2f1-d9bb847a29d4`
- **source:** onboarding
- **slug:** `ristorante-albergo-da-otello-poleggi-sas-marta`
- **città:** Marta
- **indirizzo:** Via Laertina, 5, 01010 Marta VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-da-otello-poleggi-sas-marta
- **sito:** https://www.daotello.com/
- **Google Maps:** https://maps.google.com/?cid=17068417458796156731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-da-otello-poleggi-sas-marta.it.html

### 12. Agriturismo Masseria Malopra
- **id:** `80b3990e-abeb-4314-820a-15d425052f5a`
- **source:** onboarding
- **slug:** `agriturismo-masseria-malopra-cesar`
- **città:** Martano
- **indirizzo:** Contrada Malopra, 73025 Martano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-masseria-malopra-cesar
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3052982027979710312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-masseria-malopra-cesar.it.html

### 13. Borgoincorte
- **id:** `7fae8b32-b91a-474b-8c8a-9762c3f1f56d`
- **source:** onboarding
- **slug:** `borgoincorte-martano`
- **città:** Martano
- **indirizzo:** Via Zaca, 18, 73025 Martano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgoincorte-martano
- **sito:** https://hotelscompany.net/business/borgo-in-corte-y9ya8c
- **Google Maps:** https://maps.google.com/?cid=13505499961573139328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgoincorte-martano.it.html

### 14. Dimora Assuntina Martano
- **id:** `c0a3d9ea-05d1-45d6-9b71-c92fc949715f`
- **source:** onboarding
- **slug:** `dimora-assuntina-martano-martano`
- **città:** Martano
- **indirizzo:** Vico Stretto, 14, 73025 Martano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-assuntina-martano-martano
- **sito:** https://assuntinamartano.it/
- **Google Maps:** https://maps.google.com/?cid=7684480215462353060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-assuntina-martano-martano.it.html

### 15. Dimora Storica Casa Sicuro B&B
- **id:** `9c07bbe4-8c22-4ca9-83ff-ea211a5223b0`
- **source:** onboarding
- **slug:** `dimora-storica-casa-sicuro-b-b-martano`
- **città:** Martano
- **indirizzo:** Via Cosimo Moschettini, 3, 73025 Martano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storica-casa-sicuro-b-b-martano
- **sito:** http://martano.com.es/
- **Google Maps:** https://maps.google.com/?cid=9465695299959968473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storica-casa-sicuro-b-b-martano.it.html

### 16. Il Nido Salentino
- **id:** `5cc708b3-c4ad-4f04-ac0c-284d13ba9dfa`
- **source:** onboarding
- **slug:** `il-nido-salentino-martano`
- **città:** Martano
- **indirizzo:** 73025 Martano LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nido-salentino-martano
- **sito:** https://fernandostraveltips.com/il-nido-salentino-italy
- **Google Maps:** https://maps.google.com/?cid=946073988114254386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nido-salentino-martano.it.html

### 17. Casanova Inn
- **id:** `4af30838-b1cf-4e50-9f38-dabc5ca91888`
- **source:** onboarding
- **slug:** `casanova-inn-martignacco`
- **città:** Martignacco
- **indirizzo:** Via Spilimbergo, 133, 33035 Martignacco UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casanova-inn-martignacco
- **sito:** https://www.hotelspretorian.com/casanova-inn/
- **Google Maps:** https://maps.google.com/?cid=9543339712952860860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casanova-inn-martignacco.it.html

### 18. L'Isola di Aurora
- **id:** `bf60f027-c536-4d6b-a480-ec29e80819be`
- **source:** onboarding
- **slug:** `l-isola-di-aurora-altilia`
- **città:** Martirano
- **indirizzo:** Località SAVUTO, 88040 Martirano CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-isola-di-aurora-altilia
- **sito:** https://www.lisoladiaurora.it/
- **Google Maps:** https://maps.google.com/?cid=3203287097865750806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-isola-di-aurora-altilia.it.html

### 19. Agriturismo Spinalva
- **id:** `6163c279-2c46-48f7-9b98-c24ece24c0cf`
- **source:** onboarding
- **slug:** `agriturismo-spinalva-martis`
- **città:** Martis
- **indirizzo:** Loc. Spinalva s.s. sassari tempio, n. 672 km. 22, 07030 Martis SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-spinalva-martis
- **sito:** http://www.agriturismospinalva.com/
- **Google Maps:** https://maps.google.com/?cid=11188183326045477468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-spinalva-martis.it.html

### 20. Cascina Cappelletta by Mesa
- **id:** `49dbed0b-651a-4221-b55c-2cef89847f72`
- **source:** onboarding
- **slug:** `cascina-cappelletta-by-mesa-masate`
- **città:** Masate
- **indirizzo:** Via Roma, 18, 20060 Masate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-cappelletta-by-mesa-masate
- **sito:** https://www.locandamesa.com/
- **Google Maps:** https://maps.google.com/?cid=9457996682654549729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-cappelletta-by-mesa-masate.it.html

### 21. Atlantis Palace Hotel
- **id:** `658254a0-1920-40f5-ab93-da9b115bcf96`
- **source:** onboarding
- **slug:** `atlantis-palace-hotel-mascali`
- **città:** Mascali
- **indirizzo:** Via Spiaggia, 257, 95016 Mascali CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/atlantis-palace-hotel-mascali
- **sito:** http://www.hotelatlantis.it/
- **Google Maps:** https://maps.google.com/?cid=726516360038893047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/atlantis-palace-hotel-mascali.it.html

### 22. B&B San Leonardo
- **id:** `904d05cc-8cdd-472e-b907-242ae18d0a02`
- **source:** onboarding
- **slug:** `b-b-san-leonardo-mascali`
- **città:** Mascali
- **indirizzo:** Via S. Gregorio Magno, 4, 95016 Mascali CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-leonardo-mascali
- **sito:** http://www.bedsanleonardo.com/
- **Google Maps:** https://maps.google.com/?cid=13217831100266323662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-leonardo-mascali.it.html

### 23. B&B Villa San Leonardo
- **id:** `8b1a4700-8f2c-433d-8dea-b51ef0d64b0d`
- **source:** onboarding
- **slug:** `b-b-villa-san-leonardo-mascali`
- **città:** Mascali
- **indirizzo:** Via S. Biagio, 20, 95016 Mascali CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-san-leonardo-mascali
- **sito:** http://www.villasanleonardospa.it/
- **Google Maps:** https://maps.google.com/?cid=3781735263314101550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-san-leonardo-mascali.it.html

### 24. Beb I Delfini Di Casa Paola
- **id:** `cb29367d-81b1-4489-83f5-a69bdbb563d0`
- **source:** onboarding
- **slug:** `beb-i-delfini-di-casa-paola-mascali`
- **città:** Mascali
- **indirizzo:** Via Carrata, 6, 95016 Mascali CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-i-delfini-di-casa-paola-mascali
- **sito:** https://airbb.cyou/beb-delfini-di-p37vxj
- **Google Maps:** https://maps.google.com/?cid=14298050454905323729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-i-delfini-di-casa-paola-mascali.it.html

### 25. King's House Hotel Resort
- **id:** `60d0248c-f329-4716-8f65-cf8035b35fef`
- **source:** onboarding
- **slug:** `king-s-house-hotel-resort-mascali`
- **città:** Mascali
- **indirizzo:** Via dott. Mario Amato, 23, 95016 Mascali CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/king-s-house-hotel-resort-mascali
- **sito:** http://www.kingshousehotel.it/
- **Google Maps:** https://maps.google.com/?cid=3926421506268196613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/king-s-house-hotel-resort-mascali.it.html

### 26. Tenuta Ciuri Country Resort
- **id:** `ccb13963-02af-4c45-899a-a22ce1d1aac8`
- **source:** onboarding
- **slug:** `tenuta-ciuri-country-resort-mascali`
- **città:** Mascali
- **indirizzo:** Via Catania Messina, 32, 95016 Mascali CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-ciuri-country-resort-mascali
- **sito:** https://www.tenutaciuri.com/
- **Google Maps:** https://maps.google.com/?cid=13682843628312873517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-ciuri-country-resort-mascali.it.html

### 27. B&B Terrazza dell'Etna
- **id:** `61ec2918-610d-4a9b-9ab6-1841beeebd8f`
- **source:** onboarding
- **slug:** `b-b-terrazza-dell-etna-mascalucia`
- **città:** Mascalucia
- **indirizzo:** Via Alcide de Gasperi, 92, 95030 Mascalucia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-terrazza-dell-etna-mascalucia
- **sito:** https://www.bebterrazzadelletna.com/
- **Google Maps:** https://maps.google.com/?cid=12509133709712516860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-terrazza-dell-etna-mascalucia.it.html

### 28. B&B Villa Aresco
- **id:** `5d7f10d5-1ceb-46cc-bb36-1dfba4ef4138`
- **source:** onboarding
- **slug:** `b-b-villa-aresco-mascalucia`
- **città:** Mascalucia
- **indirizzo:** Via del Bosco, 160, 95030 Mascalucia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-aresco-mascalucia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8116317539871995977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-aresco-mascalucia.it.html

### 29. Etna Botanic Garden
- **id:** `1884fcd4-c0c7-4142-9420-0c9fb2808149`
- **source:** onboarding
- **slug:** `etna-botanic-garden-mascalucia`
- **città:** Mascalucia
- **indirizzo:** Via Trinità, 34, 95030 Mascalucia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/etna-botanic-garden-mascalucia
- **sito:** https://www.etnabotanicgarden.com/
- **Google Maps:** https://maps.google.com/?cid=9940617453143500932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/etna-botanic-garden-mascalucia.it.html

### 30. B&b delle Rose
- **id:** `15cca8e1-ae30-4d17-b19b-51c04880e0b4`
- **source:** onboarding
- **slug:** `b-b-delle-rose-maschito`
- **città:** Maschito
- **indirizzo:** Estramurale Forenza, 85020 Maschito PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-delle-rose-maschito
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12963401641756197292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-delle-rose-maschito.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
