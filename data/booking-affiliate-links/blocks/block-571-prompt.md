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

## Batch 571 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Azienda Agrituristica "Valle del Rio" di Tuzi Fabio
- **id:** `cc7b27a4-3b04-460f-9715-90149f97ac3f`
- **source:** onboarding
- **slug:** `azienda-agrituristica-valle-del-rio-di-tuzi-fabi-san-vincenzo-valle-roveto`
- **città:** San Vincenzo Valle Roveto
- **indirizzo:** Località Cancavane, 1, 67050 San Vincenzo Valle Roveto AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-valle-del-rio-di-tuzi-fabi-san-vincenzo-valle-roveto
- **sito:** http://www.valledelrio.it/
- **Google Maps:** https://maps.google.com/?cid=3049121697027173079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-valle-del-rio-di-tuzi-fabi-san-vincenzo-valle-roveto.it.html

### 2. Best Western Hotel Ferrari
- **id:** `d6de0fc1-8990-4ba7-9b4a-b1b56df1f0fe`
- **source:** onboarding
- **slug:** `best-western-hotel-ferrari-avella`
- **città:** San Vitaliano
- **indirizzo:** V. Nazionale delle Puglie, 349, 80030 San Vitaliano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-ferrari-avella
- **sito:** http://www.hotelferrari.it/
- **Google Maps:** https://maps.google.com/?cid=17877774754816780630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-ferrari-avella.it.html

### 3. Affittacamere "Al Santuario"
- **id:** `014128aa-9c6e-4851-9767-29ef80f723d8`
- **source:** onboarding
- **slug:** `affittacamere-al-santuario-azzano-decimo`
- **città:** San Vito
- **indirizzo:** Via Madonna di Rosa, 25, 33078 San Vito al Tagliamento PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-al-santuario-azzano-decimo
- **sito:** http://www.alsantuarioaffittacamere.com/
- **Google Maps:** https://maps.google.com/?cid=3796473227986873113&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-al-santuario-azzano-decimo.it.html

### 4. Agriturismo Il Cammino
- **id:** `8bb462f0-b8e9-4eee-abe1-f3b357e87fe8`
- **source:** onboarding
- **slug:** `agriturismo-il-cammino-aiello-del-friuli`
- **città:** San Vito
- **indirizzo:** Via Julia, 19, 33050 San Vito al Torre UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-cammino-aiello-del-friuli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=453580199913854078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-cammino-aiello-del-friuli.it.html

### 5. Albergo Antelao
- **id:** `f273544d-388e-49d7-938f-632f9a34d2c6`
- **source:** onboarding
- **slug:** `albergo-antelao-borca-di-cadore`
- **città:** San Vito
- **indirizzo:** Via Costa, 3, 32046 San Vito di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-antelao-borca-di-cadore
- **sito:** http://www.albergoantelao.it/servizi/
- **Google Maps:** https://maps.google.com/?cid=9458125737951095673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-antelao-borca-di-cadore.it.html

### 6. B&B Casa Licheri
- **id:** `13a67877-bb79-4159-b0cd-4efaae385a3f`
- **source:** onboarding
- **slug:** `b-b-casa-licheri-san-vito`
- **città:** San Vito
- **indirizzo:** Via La Marmora, 59, 09040 San Vito CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-licheri-san-vito
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6946314207906559508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-licheri-san-vito.it.html

### 7. B&B Il Mandorlo
- **id:** `89a3191e-4845-4567-9d2a-854e144d59a8`
- **source:** onboarding
- **slug:** `b-b-il-mandorlo-san-vito`
- **città:** San Vito
- **indirizzo:** Vicolo B Lamarmora, 09040 San Vito CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-mandorlo-san-vito
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7594313510080617075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-mandorlo-san-vito.it.html

### 8. B&B Martina
- **id:** `fd8b7abe-fa69-4291-930e-e8689e99520b`
- **source:** onboarding
- **slug:** `b-b-martina-san-vito`
- **città:** San Vito
- **indirizzo:** Vcolo "A, Via Vitt.Emanuele, 2, 09040 San Vito CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-martina-san-vito
- **sito:** https://booking-directly.com/widgets/Idk60ZYz69NRAAz6BkzpQw5CO1nu46nEDyDsPtsT6PAUK3vXLS9wTLc1wSdta/properties
- **Google Maps:** https://maps.google.com/?cid=5923408031003841560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-martina-san-vito.it.html

### 9. B&B Sa Specula
- **id:** `5c2ebfcb-4b32-4660-8e24-9383a67e5285`
- **source:** onboarding
- **slug:** `b-b-sa-specula-san-vito`
- **città:** San Vito
- **indirizzo:** B&B Sa Specula, Via La Marmora, 61, 09040 San Vito CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sa-specula-san-vito
- **sito:** https://beb.it/saspecula
- **Google Maps:** https://maps.google.com/?cid=8442466058151203209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sa-specula-san-vito.it.html

### 10. Bed and Breakfast Casa della Fornace
- **id:** `0db82ed2-86c2-47f0-827d-f2207c6df33b`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casa-della-fornace-aiello-del-friuli`
- **città:** San Vito
- **indirizzo:** Via Venezia, 7, 33050 San Vito al Torre UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casa-della-fornace-aiello-del-friuli
- **sito:** http://www.casadellafornace.it/
- **Google Maps:** https://maps.google.com/?cid=6126414720428097190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casa-della-fornace-aiello-del-friuli.it.html

### 11. Casa Bianca Pizzeria Ristorante Albergo
- **id:** `29c7bf90-1d90-4f4f-8564-94a62fe53633`
- **source:** onboarding
- **slug:** `casa-bianca-pizzeria-ristorante-albergo-aiello-del-friuli`
- **città:** San Vito
- **indirizzo:** Via Gorizia, 3, 33050 San Vito Al Torre UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-bianca-pizzeria-ristorante-albergo-aiello-del-friuli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3363024946896347088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-bianca-pizzeria-ristorante-albergo-aiello-del-friuli.it.html

### 12. Chalet Al Lago
- **id:** `02097390-d03d-4cca-a269-d1977c8818f5`
- **source:** onboarding
- **slug:** `chalet-al-lago-borca-di-cadore`
- **città:** San Vito
- **indirizzo:** Via al Lago, 73, 32046 San Vito di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-al-lago-borca-di-cadore
- **sito:** http://www.chaletallagocortina.it/
- **Google Maps:** https://maps.google.com/?cid=8233710052515606772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-al-lago-borca-di-cadore.it.html

### 13. Dimora del Cammino
- **id:** `7c488bd1-6b8e-4869-8097-d4a9ac3e9b6f`
- **source:** onboarding
- **slug:** `dimora-del-cammino-aiello-del-friuli`
- **città:** San Vito
- **indirizzo:** Via Roma, 47, 33050 San Vito Al Torre UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-del-cammino-aiello-del-friuli
- **sito:** https://resvit.cyou/dimora-del-cammino-dk7gg1
- **Google Maps:** https://maps.google.com/?cid=16700340043261841568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-del-cammino-aiello-del-friuli.it.html

### 14. Dolomiti Sport Hotel
- **id:** `34fcdead-1b9d-48e3-b2a3-8611d279a6da`
- **source:** onboarding
- **slug:** `dolomiti-sport-hotel-borca-di-cadore`
- **città:** San Vito
- **indirizzo:** V. Roma, 33, 32046 San Vito di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolomiti-sport-hotel-borca-di-cadore
- **sito:** http://www.dolomitisporthotel.it/
- **Google Maps:** https://maps.google.com/?cid=16704515207856029937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolomiti-sport-hotel-borca-di-cadore.it.html

### 15. HG Casa Montana - Guest House
- **id:** `4a36fb10-ef0a-4705-831a-3fdf971d274b`
- **source:** onboarding
- **slug:** `hg-casa-montana-guest-house-borca-di-cadore`
- **città:** San Vito
- **indirizzo:** Via Costa, 9, 32046 San Vito di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hg-casa-montana-guest-house-borca-di-cadore
- **sito:** https://www.italianhotelgroup.net/hotel/hgcasamontana?
- **Google Maps:** https://maps.google.com/?cid=8836031638735600616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hg-casa-montana-guest-house-borca-di-cadore.it.html

### 16. Hotel "Il Cardo"
- **id:** `1c1a386a-43e2-4555-a722-5d10b1595c08`
- **source:** onboarding
- **slug:** `hotel-il-cardo-borca-di-cadore`
- **città:** San Vito
- **indirizzo:** Via Belvedere, 91, 32046 San Vito di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-cardo-borca-di-cadore
- **sito:** http://www.hotelilcardo.com/?utm_source=gmb_2024&utm_medium=gmb_2024&utm_campaign=gmb_2024
- **Google Maps:** https://maps.google.com/?cid=13645042478980668162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-cardo-borca-di-cadore.it.html

### 17. Hotel Meublé Barancio
- **id:** `a1deb6e5-d161-4511-8e35-dc459e74bded`
- **source:** onboarding
- **slug:** `hotel-meuble-barancio-borca-di-cadore`
- **città:** San Vito
- **indirizzo:** Via Belvedere, 108, 32046 San Vito di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meuble-barancio-borca-di-cadore
- **sito:** https://www.baranciodolomiti.it/
- **Google Maps:** https://maps.google.com/?cid=6134480585600346442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meuble-barancio-borca-di-cadore.it.html

### 18. Hotel Patriarca Wellness - Ristorante La Piramide
- **id:** `7cb766f5-afbe-4a90-b914-7fa3b05f4ddc`
- **source:** onboarding
- **slug:** `hotel-patriarca-wellness-ristorante-la-piramide-annone-veneto`
- **città:** San Vito
- **indirizzo:** Via Antonio Pascatti, 6, 33078 San Vito al Tagliamento PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-patriarca-wellness-ristorante-la-piramide-annone-veneto
- **sito:** http://www.hotelpatriarca.it/
- **Google Maps:** https://maps.google.com/?cid=12605658718733396200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-patriarca-wellness-ristorante-la-piramide-annone-veneto.it.html

### 19. Ostello Europa
- **id:** `ea3badf3-0008-4915-9aef-af3b0d9dece1`
- **source:** onboarding
- **slug:** `ostello-europa-azzano-decimo`
- **città:** San Vito
- **indirizzo:** Via Pomponio Amalteo, 39, 33078 San Vito al Tagliamento PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-europa-azzano-decimo
- **sito:** http://www.ostelloeuropa.it/
- **Google Maps:** https://maps.google.com/?cid=2121833822960145220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-europa-azzano-decimo.it.html

### 20. B&b Sud e Magia
- **id:** `b0589d8d-2b40-4404-bb96-849850ca757b`
- **source:** onboarding
- **slug:** `b-b-sud-e-magia-san-vittore-del-lazio`
- **città:** San Vittore del Lazio
- **indirizzo:** Via Lecine, 03040 San Vittore del Lazio FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sud-e-magia-san-vittore-del-lazio
- **sito:** https://www.booking.com/hotel/it/b-amp-b-sud-e-magia.it.html?aid=311091;label=b-amp-b-sud-e-magia-_CVBR_UlMvMNv1Mg_C0KewSM259618143096%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap1t1%3Aneg%3Afi%3Atikwd-415430248931%3Alp20554%3Ali%3Adem%3Adm;sid=e92bd9d7aed0a53a8c119fec9036078a;cdist=2%2C2%20km;checkin=2018-06-07;checkout=2018-06-08;dest_id=-128151;dest_type=city;dist=0;group_adults=2;hapos=1;highlighted_blocks=294141602_109587124_2_33_0;m_occ=2;matching_block_id=294141602_109587124_2_33_0;room1=A%2CA;sb_price_type=total;srepoch=1528349928;srpvid=3be027b3e1530614;type=total;ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=9823854818791897647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sud-e-magia-san-vittore-del-lazio.it.html

### 21. AS Hotel Sempione Fiera
- **id:** `8b05e820-0f21-491e-a2bf-022b0299766e`
- **source:** onboarding
- **slug:** `as-hotel-sempione-fiera-san-vittore-olona`
- **città:** San Vittore Olona
- **indirizzo:** SS33 del Sempione, 320, 20028 San Vittore Olona MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/as-hotel-sempione-fiera-san-vittore-olona
- **sito:** http://www.ashotelsempionefiera.it/
- **Google Maps:** https://maps.google.com/?cid=12805966195403276751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/as-hotel-sempione-fiera-san-vittore-olona.it.html

### 22. Poli Hotel
- **id:** `b8b2bad0-1b4e-4e73-bde2-914bb6c9224c`
- **source:** onboarding
- **slug:** `poli-hotel-san-vittore-olona`
- **città:** San Vittore Olona
- **indirizzo:** SS33 del Sempione, 241, 20028 San Vittore Olona MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poli-hotel-san-vittore-olona
- **sito:** https://www.polihotel.it/
- **Google Maps:** https://maps.google.com/?cid=1984446318746712531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poli-hotel-san-vittore-olona.it.html

### 23. Hotel Ezzelino
- **id:** `d59c3f8c-3415-4042-9438-cf1792435f67`
- **source:** onboarding
- **slug:** `hotel-ezzelino-san-zenone-degli-ezzelini`
- **città:** San Zenone degli Ezzelini
- **indirizzo:** Via G. Marconi, 55, 31020 San Zenone degli Ezzelini TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ezzelino-san-zenone-degli-ezzelini
- **sito:** http://www.hotelezzelino.com/
- **Google Maps:** https://maps.google.com/?cid=18417967623563278623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ezzelino-san-zenone-degli-ezzelini.it.html

### 24. Relais Santo Stefano
- **id:** `cc6863ef-a33e-4065-a3e3-253613d20c2a`
- **source:** onboarding
- **slug:** `relais-santo-stefano-sandigliano`
- **città:** Sandigliano
- **indirizzo:** Via Giuseppe Garibaldi, 5, 13876 Sandigliano BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-santo-stefano-sandigliano
- **sito:** http://www.relaissantostefano.com/
- **Google Maps:** https://maps.google.com/?cid=5230963166001199278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-santo-stefano-sandigliano.it.html

### 25. HOTEL QUERINI. Essential Business Hotel a Sandrigo
- **id:** `55ff9be0-5226-470e-9432-1424e84a0d86`
- **source:** onboarding
- **slug:** `hotel-querini-essential-business-hotel-a-sandrig-sandrigo`
- **città:** Sandrigo
- **indirizzo:** Viale della Repubblica, 27, 36066 Sandrigo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-querini-essential-business-hotel-a-sandrig-sandrigo
- **sito:** http://www.hotelquerini.com/
- **Google Maps:** https://maps.google.com/?cid=14517252245541597040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-querini-essential-business-hotel-a-sandrig-sandrigo.it.html

### 26. Hotel Scaldaferro
- **id:** `ba8cde57-00c7-4a04-99ae-ceb40d776575`
- **source:** onboarding
- **slug:** `hotel-scaldaferro-sandrigo`
- **città:** Sandrigo
- **indirizzo:** Via Scaldaferro 3, 36066 Sandrigo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-scaldaferro-sandrigo
- **sito:** http://www.hotelscaldaferro.com/
- **Google Maps:** https://maps.google.com/?cid=14862252078791121752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-scaldaferro-sandrigo.it.html

### 27. Locanda la Via del Sale
- **id:** `efac520e-f9e0-4e67-a905-f5920265f508`
- **source:** onboarding
- **slug:** `locanda-la-via-del-sale-sanfront`
- **città:** Sanfront
- **indirizzo:** Via Segheria, 4, 12030 Sanfront CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-via-del-sale-sanfront
- **sito:** http://www.rifugiovesulus.it/
- **Google Maps:** https://maps.google.com/?cid=9459778145728943955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-via-del-sale-sanfront.it.html

### 28. Hotel San Giorgio
- **id:** `aae5a4d0-0d5c-4a4d-a3e5-dea31f2b44cb`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-sangano`
- **città:** Sangano
- **indirizzo:** Via S. Giorgio, 41, 10090 Sangano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-sangano
- **sito:** https://www.sgh.it/
- **Google Maps:** https://maps.google.com/?cid=13028829566224208250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-sangano.it.html

### 29. Dimora del Borgo
- **id:** `b89880f3-b124-4466-a293-60e880c8f6f0`
- **source:** onboarding
- **slug:** `dimora-del-borgo-sangineto`
- **città:** Sangineto
- **indirizzo:** Don Luigi Sturzo, 87020 Sangineto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-del-borgo-sangineto
- **sito:** http://www.dimoradelborgo.com/
- **Google Maps:** https://maps.google.com/?cid=8540484787661311095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-del-borgo-sangineto.it.html

### 30. Hotel delle Stelle Beach Resort
- **id:** `c736b2f2-1f7b-40b2-9340-34d27bc44a43`
- **source:** onboarding
- **slug:** `hotel-delle-stelle-beach-resort-sangineto`
- **città:** Sangineto
- **indirizzo:** Via della Libertà, 40, 87020 Sangineto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delle-stelle-beach-resort-sangineto
- **sito:** http://www.hoteldellestelle.it/
- **Google Maps:** https://maps.google.com/?cid=1116492016614076267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delle-stelle-beach-resort-sangineto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
