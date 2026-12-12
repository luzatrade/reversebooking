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

## Batch 493 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ristorante Croce Bianca
- **id:** `c80e80ec-cf71-4268-9fc4-841e0a49bdcd`
- **source:** onboarding
- **slug:** `hotel-ristorante-croce-bianca-omegna`
- **città:** Omegna
- **indirizzo:** Via Giuseppe Mazzini, 2, 28887 Omegna VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-croce-bianca-omegna
- **sito:** http://www.hotelcrocebianca.net/
- **Google Maps:** https://maps.google.com/?cid=9120768115184782069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-croce-bianca-omegna.it.html

### 2. Luci dal Lago
- **id:** `2038940f-d283-4fd2-9e4c-60db60dffb69`
- **source:** onboarding
- **slug:** `luci-dal-lago-omegna`
- **città:** Omegna
- **indirizzo:** Via Repubblica, 72, 28887 Omegna VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luci-dal-lago-omegna
- **sito:** https://luci-dal-lago.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=17662802048059486896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luci-dal-lago-omegna.it.html

### 3. S'apposentu 'e Santa Ruche
- **id:** `bf05b7ea-5f6f-41d0-80d9-df9d48e09383`
- **source:** onboarding
- **slug:** `s-apposentu-e-santa-ruche-anela`
- **città:** Oniferi
- **indirizzo:** Via Fratelli Cambosu, 18, 08020 Oniferi NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/s-apposentu-e-santa-ruche-anela
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10288707271591771599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/s-apposentu-e-santa-ruche-anela.it.html

### 4. B&B LE AQUANE
- **id:** `2156e5eb-ee3c-4fc2-88ad-39976e14d8b3`
- **source:** onboarding
- **slug:** `b-b-le-aquane-ono-san-pietro`
- **città:** Ono San Pietro
- **indirizzo:** V. Mossino, 1, 25040 Ono San Pietro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-aquane-ono-san-pietro
- **sito:** https://www.leaquane.it/
- **Google Maps:** https://maps.google.com/?cid=10785327005835723565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-aquane-ono-san-pietro.it.html

### 5. PerBaccoBar Bed and Breakfast Brescia
- **id:** `b91ff990-2ff4-4741-9ade-8f21239543be`
- **source:** onboarding
- **slug:** `perbaccobar-bed-and-breakfast-brescia-ono-san-pietro`
- **città:** Ono San Pietro
- **indirizzo:** Via Nuova, 2, 25040 Ono San Pietro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/perbaccobar-bed-and-breakfast-brescia-ono-san-pietro
- **sito:** http://bbperbaccobar.altervista.org/it_IT/
- **Google Maps:** https://maps.google.com/?cid=12932911662798829133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/perbaccobar-bed-and-breakfast-brescia-ono-san-pietro.it.html

### 6. Ca' Do Diao
- **id:** `61e45abd-d85a-42fc-9c4d-5a0cb01e3a4f`
- **source:** onboarding
- **slug:** `ca-do-diao-aquila-d-arroscia`
- **città:** Onzo
- **indirizzo:** Località Varavo Inferiore, 15, 17030 Onzo SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-do-diao-aquila-d-arroscia
- **sito:** http://agriturismocadodiao.it/
- **Google Maps:** https://maps.google.com/?cid=12135769632395364696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-do-diao-aquila-d-arroscia.it.html

### 7. Acca Sporting Milano
- **id:** `f9cf5580-06e1-4cfb-aa56-de36fe81a782`
- **source:** onboarding
- **slug:** `acca-sporting-milano-opera`
- **città:** Opera
- **indirizzo:** Via Sporting Mirasole, 56, 20090 Opera MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acca-sporting-milano-opera
- **sito:** http://www.accasporting.com/
- **Google Maps:** https://maps.google.com/?cid=497577629374347732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acca-sporting-milano-opera.it.html

### 8. Golf Hotel Milano
- **id:** `f832c1e3-daba-4be0-98b2-ada940f7ef89`
- **source:** onboarding
- **slug:** `golf-hotel-milano-opera`
- **città:** Opera
- **indirizzo:** Via Abruzzo, snc, 20073 Opera MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/golf-hotel-milano-opera
- **sito:** https://www.golfhotelmilano.com/
- **Google Maps:** https://maps.google.com/?cid=8980407458157525281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/golf-hotel-milano-opera.it.html

### 9. Hotel Verdeneve
- **id:** `6dfd538f-9f80-40f7-b725-209969c44286`
- **source:** onboarding
- **slug:** `hotel-verdeneve-opi`
- **città:** Opi
- **indirizzo:** S.R. 83 Marsicana, Km. 50, 67030 Opi AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-verdeneve-opi
- **sito:** http://www.hotelverdeneve.com/
- **Google Maps:** https://maps.google.com/?cid=1918701072385872049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-verdeneve-opi.it.html

### 10. Hotel-Residence Il Chiostro
- **id:** `c7663ac9-3590-4d67-8bd9-4e920b1dbd43`
- **source:** onboarding
- **slug:** `hotel-residence-il-chiostro-oppeano`
- **città:** Oppeano
- **indirizzo:** Via Roma, 85, 37050 Oppeano VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-il-chiostro-oppeano
- **sito:** http://www.hotelilchiostro.it/
- **Google Maps:** https://maps.google.com/?cid=18420567821955241291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-il-chiostro-oppeano.it.html

### 11. La Portella - Albergo Diffuso
- **id:** `4a8b4b64-0f18-4cd7-987e-7814d061c28e`
- **source:** onboarding
- **slug:** `la-portella-albergo-diffuso-oppido-lucano`
- **città:** Oppido Lucano
- **indirizzo:** Via Balestrieri, 110, 85015 Oppido Lucano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-portella-albergo-diffuso-oppido-lucano
- **sito:** http://www.laportella.it/
- **Google Maps:** https://maps.google.com/?cid=5872411298450034300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-portella-albergo-diffuso-oppido-lucano.it.html

### 12. Agriturismo Usurtala
- **id:** `a5b0ab1f-6a7b-4fa1-91f3-d07fec622646`
- **source:** onboarding
- **slug:** `agriturismo-usurtala-ala-di-stura`
- **città:** Orani
- **indirizzo:** Località Usurtala, 08026 Orani NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-usurtala-ala-di-stura
- **sito:** http://www.usurtala.com/
- **Google Maps:** https://maps.google.com/?cid=5967506569052742118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-usurtala-ala-di-stura.it.html

### 13. B&B Campobasso Il girasole - A casa di Ale
- **id:** `e9be80fc-8fdb-4cdf-85f6-e617d83f5fe9`
- **source:** onboarding
- **slug:** `b-b-campobasso-il-girasole-a-casa-di-ale-oratino`
- **città:** Oratino
- **indirizzo:** Contrada Peschiatura n, 29, 86010 Oratino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-campobasso-il-girasole-a-casa-di-ale-oratino
- **sito:** https://www.booking.com/searchresults.it.html?aid=1288221&label=metagha-link-mapresultsIT-hotel-4152030_dev-desktop_los-1_bw-2_dow-Sunday_defdate-1_room-0_lang-it_curr-EUR_gstadt-2_rateid-0_aud-102523614_cid-75&sid=5dc8b167fa7b22f586185110a3cad8aa&checkin_monthday=28&checkin_year_month=2018-10&checkout_monthday=29&checkout_year_month=2018-10&class_interval=1&dest_id=-123367&dest_type=city&do_availability_check=1&dtdisc=0&group_adults=1&group_children=0&highlighted_hotels=4152030&hp_avform=1&inac=0&index_postcard=0&label_click=undef&no_rooms=1&offset=0&postcard=0&raw_dest_type=city&room1=A&sb_price_type=total&slp_r_match=0&src=hotel&ss_all=0&ssb=empty&sshis=0&track_hp_back_button=1#hotel_4152030-back
- **Google Maps:** https://maps.google.com/?cid=16828461162126587104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-campobasso-il-girasole-a-casa-di-ale-oratino.it.html

### 14. B&B Il Vigneto
- **id:** `87f9df2c-0bcf-4231-a1c1-9c4b2daea37e`
- **source:** onboarding
- **slug:** `b-b-il-vigneto-oratino`
- **città:** Oratino
- **indirizzo:** Strada Comunale, Contrada Lenze, 6, 86010 Oratino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vigneto-oratino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15508452449062007143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vigneto-oratino.it.html

### 15. B&B Pagliarelle
- **id:** `d7df08c5-688e-4c8e-967a-437fa738c451`
- **source:** onboarding
- **slug:** `b-b-pagliarelle-oratino`
- **città:** Oratino
- **indirizzo:** Via Circonvallazione San Bonifacio, 1, 86010 Oratino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pagliarelle-oratino
- **sito:** http://www.bed-and-breakfast.it/pagina.cfm?ID=4468&IDregione=11
- **Google Maps:** https://maps.google.com/?cid=12644827531674013006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pagliarelle-oratino.it.html

### 16. Agriturismo Cascina Gorgia
- **id:** `e5db8f26-feae-4649-ae71-7b5e1cf43cf2`
- **source:** onboarding
- **slug:** `agriturismo-cascina-gorgia-orbassano`
- **città:** Orbassano
- **indirizzo:** Str. Stupinigi, 80, 10043 Orbassano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-gorgia-orbassano
- **sito:** https://www.cascinagorgia.it/
- **Google Maps:** https://maps.google.com/?cid=6361391624054793125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-gorgia-orbassano.it.html

### 17. Apparta hotel
- **id:** `05f7b076-4426-4788-b8bb-16018fb0e2b0`
- **source:** onboarding
- **slug:** `apparta-hotel-orbassano`
- **città:** Orbassano
- **indirizzo:** Via Bellezia, 2, 10043 Orbassano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/apparta-hotel-orbassano
- **sito:** http://www.appartahotel.eu/
- **Google Maps:** https://maps.google.com/?cid=5114086973672002811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/apparta-hotel-orbassano.it.html

### 18. Hotel Eden
- **id:** `d8add0f6-ac72-47ef-b0bf-bd305790fe66`
- **source:** onboarding
- **slug:** `hotel-eden-orbassano`
- **città:** Orbassano
- **indirizzo:** Str. Rivalta, 15, 10043 Orbassano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-orbassano
- **sito:** http://www.edenhotel.info/
- **Google Maps:** https://maps.google.com/?cid=5903754771356789130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-orbassano.it.html

### 19. La Casa di Nonna Lina
- **id:** `ddfb89d0-27ad-45b0-be0e-a819a1a912db`
- **source:** onboarding
- **slug:** `la-casa-di-nonna-lina-ordona`
- **città:** Ordona
- **indirizzo:** Via Irpinia, 3/A, 71040 Ordona FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-nonna-lina-ordona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9513678047234186250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-nonna-lina-ordona.it.html

### 20. B&B Ca' Teonghio
- **id:** `fcdd9a75-87ed-48ee-b561-a34e1297a876`
- **source:** onboarding
- **slug:** `b-b-ca-teonghio-orgiano`
- **città:** Orgiano
- **indirizzo:** Via Teonghio, 128, 36040 Orgiano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-teonghio-orgiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14181871668082554342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-teonghio-orgiano.it.html

### 21. AgriQuartuccio b&b/Piscina salata
- **id:** `4dc3e896-8697-4629-ba76-7212f77b0489`
- **source:** onboarding
- **slug:** `agriquartuccio-b-b-piscina-salata-anticoli-corrado`
- **città:** Oricola
- **indirizzo:** Strada Provinciale del Cavaliere, 67063 Oricola AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriquartuccio-b-b-piscina-salata-anticoli-corrado
- **sito:** https://www.agriquartuccio.it/
- **Google Maps:** https://maps.google.com/?cid=5701265017602986249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriquartuccio-b-b-piscina-salata-anticoli-corrado.it.html

### 22. Al Cavaliere Ristorante Albergo
- **id:** `49858ede-fffa-44a0-a3d9-8ecd47287991`
- **source:** onboarding
- **slug:** `al-cavaliere-ristorante-albergo-anticoli-corrado`
- **città:** Oricola
- **indirizzo:** Via Tiburtina Valeria km 67,200, 67063 Oricola AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-cavaliere-ristorante-albergo-anticoli-corrado
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6514909178726870324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-cavaliere-ristorante-albergo-anticoli-corrado.it.html

### 23. La Posteria by iCasamia
- **id:** `484712be-040e-4e75-aa8c-f5c1540412d1`
- **source:** onboarding
- **slug:** `la-posteria-by-icasamia-orino`
- **città:** Orino
- **indirizzo:** Via General Cantore, 4, 21030 Orino VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-posteria-by-icasamia-orino
- **sito:** http://www.icasamia.it/laposteria
- **Google Maps:** https://maps.google.com/?cid=17292909551999956536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-posteria-by-icasamia-orino.it.html

### 24. Agriturismo Antico Casale
- **id:** `3f2c419c-21d8-4944-8b90-8e96b367b352`
- **source:** onboarding
- **slug:** `agriturismo-antico-casale-oriolo`
- **città:** Oriolo
- **indirizzo:** Contrada Santa Marina, 7, 87073 Oriolo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antico-casale-oriolo
- **sito:** https://it-it.facebook.com/AnticoCasaleOriolo
- **Google Maps:** https://maps.google.com/?cid=15390985120891536442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antico-casale-oriolo.it.html

### 25. Agriturismo Cervinace
- **id:** `d98ce791-298a-41c6-964a-d32ba57e2fb7`
- **source:** onboarding
- **slug:** `agriturismo-cervinace-oriolo`
- **città:** Oriolo
- **indirizzo:** C/da Cervinace, 4, 87073 Oriolo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cervinace-oriolo
- **sito:** https://www.facebook.com/agriturismo.cervinace/?locale=it_IT
- **Google Maps:** https://maps.google.com/?cid=2516346658782692581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cervinace-oriolo.it.html

### 26. B&B Il Parco stanza Garibaldi
- **id:** `c7574b31-eb17-437f-948f-cb3238f51513`
- **source:** onboarding
- **slug:** `b-b-il-parco-stanza-garibaldi-oriolo-romano`
- **città:** Oriolo Romano
- **indirizzo:** Via Orsini, 4, 01010 Oriolo Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-parco-stanza-garibaldi-oriolo-romano
- **sito:** https://www.airbnb.it/rooms/1380675712100125684?viralityEntryPoint=1&s=76
- **Google Maps:** https://maps.google.com/?cid=14485692941376478876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-parco-stanza-garibaldi-oriolo-romano.it.html

### 27. "Via dei Mari" Guest House
- **id:** `479b5a58-9d1c-4bcb-94b8-7570f53bf371`
- **source:** onboarding
- **slug:** `via-dei-mari-guest-house-oristano`
- **città:** Oristano
- **indirizzo:** Via Case Sparse, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-dei-mari-guest-house-oristano
- **sito:** https://www.viadeimari.it/
- **Google Maps:** https://maps.google.com/?cid=3888190512488980238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-dei-mari-guest-house-oristano.it.html

### 28. B&B Al Rimedio
- **id:** `b85cbae1-08aa-4b0c-91bf-f6a87a3cd6be`
- **source:** onboarding
- **slug:** `b-b-al-rimedio-oristano`
- **città:** Oristano
- **indirizzo:** Via delle Grazie, 2, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-rimedio-oristano
- **sito:** http://www.alrimedio.it/
- **Google Maps:** https://maps.google.com/?cid=2703917684982655914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-rimedio-oristano.it.html

### 29. Blao Boutique Hotel
- **id:** `4f71d99e-6741-4c53-bec8-5dc16305b00c`
- **source:** onboarding
- **slug:** `blao-boutique-hotel-oristano`
- **città:** Oristano
- **indirizzo:** Via Giuseppe Mazzini, 112, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blao-boutique-hotel-oristano
- **sito:** https://www.blaoboutiquehotel.com/hotel
- **Google Maps:** https://maps.google.com/?cid=2904802718095617358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blao-boutique-hotel-oristano.it.html

### 30. Dimora del Chiostro
- **id:** `b8920cda-8347-415a-8868-403496bd595e`
- **source:** onboarding
- **slug:** `dimora-del-chiostro-oristano`
- **città:** Oristano
- **indirizzo:** Via Carmine, 8, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-del-chiostro-oristano
- **sito:** http://dimora-del-chiostro.com.es/
- **Google Maps:** https://maps.google.com/?cid=11623482998308003974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-del-chiostro-oristano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
