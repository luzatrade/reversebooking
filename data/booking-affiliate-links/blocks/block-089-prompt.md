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

## Batch 089 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. S'apposentu
- **id:** `f13594e2-9baf-4dbe-93eb-1ed1a325505e`
- **source:** onboarding
- **slug:** `s-apposentu-aritzo`
- **città:** Aritzo
- **indirizzo:** Via Bachisio Sulis, 1, 08031 Aritzo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/s-apposentu-aritzo
- **sito:** http://www.booking.com/hotel/it/s-39-apposentu.it.html?aid=311091;label=s-39-apposentu-WPhDVsgBcXV5mytWzMYkaQS161704455589:pl:ta:p1:p2:ac:ap1t1:neg:fi:tikwd-195657188957:lp1008202:li:dec:dm;sid=d2dd73a4fe64ae2fcb09c6a002ec9d57;dest_id=-110686;dest_type=city;dist=0;hpos=1;room1=A,A;sb_price_type=total;srfid=6d992cef07b33d4ed59698920ecf4fbe0965aa1eX1;type=total;ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=10464451976443027907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/s-apposentu-aritzo.it.html

### 2. cherry home casa vacanza CIN IT103003C2R4YJFYD4
- **id:** `ed400bce-8283-4c9d-a0ac-63d580cb5ee6`
- **source:** onboarding
- **slug:** `cherry-home-casa-vacanza-cin-it103003c2r4yjfyd4-arizzano`
- **città:** Arizzano
- **indirizzo:** Corso Roma, 8, 28811 Arizzano VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cherry-home-casa-vacanza-cin-it103003c2r4yjfyd4-arizzano
- **sito:** https://cherryhome.italygetaway.top/
- **Google Maps:** https://maps.google.com/?cid=903847043083434953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cherry-home-casa-vacanza-cin-it103003c2r4yjfyd4-arizzano.it.html

### 3. Hotel Pian Nava
- **id:** `882146ff-6a84-4104-bf8a-88ca04c9b4c5`
- **source:** onboarding
- **slug:** `hotel-pian-nava-arizzano`
- **città:** Arizzano
- **indirizzo:** Via Milano, 21, 28813 Pian Nava VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pian-nava-arizzano
- **sito:** http://www.hotelpiannava.com/
- **Google Maps:** https://maps.google.com/?cid=10512044081120791076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pian-nava-arizzano.it.html

### 4. La Gatéra Guest House (Cin IT103003B4YX3PZM4B CIR 103003-AFF-00002)
- **id:** `caed26a9-ac7d-4a92-b089-2ce28f8479b8`
- **source:** onboarding
- **slug:** `la-gatera-guest-house-cin-it103003b4yx3pzm4b-cir-arizzano`
- **città:** Arizzano
- **indirizzo:** Via Arizzano, 20, 28811 Cissano VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gatera-guest-house-cin-it103003b4yx3pzm4b-cir-arizzano
- **sito:** https://airbnb.com/h/lagateraguesthouse
- **Google Maps:** https://maps.google.com/?cid=11568055518075466727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gatera-guest-house-cin-it103003b4yx3pzm4b-cir-arizzano.it.html

### 5. Tra Lago e Stelle
- **id:** `7ed42d92-c205-400c-96a4-d30922edc89f`
- **source:** onboarding
- **slug:** `tra-lago-e-stelle-arizzano`
- **città:** Arizzano
- **indirizzo:** Via Arizzano, 11, 28811 Cissano VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tra-lago-e-stelle-arizzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17461711034926295767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tra-lago-e-stelle-arizzano.it.html

### 6. Agriturismo Le Ginestre
- **id:** `840d410f-acc8-44eb-b25a-5e3c92626ade`
- **source:** onboarding
- **slug:** `agriturismo-le-ginestre-arlena-di-castro`
- **città:** Arlena di Castro
- **indirizzo:** Strada Verentana, km.16/700, 01010 Loc. Ginestreto, VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-ginestre-arlena-di-castro
- **sito:** http://www.agriturismoleginestre.it/
- **Google Maps:** https://maps.google.com/?cid=11155873127234817125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-ginestre-arlena-di-castro.it.html

### 7. B&B Lilly's Home
- **id:** `256bad0d-5768-456f-b323-3961cf860577`
- **source:** onboarding
- **slug:** `b-b-lilly-s-home-arluno`
- **città:** Arluno
- **indirizzo:** Via Santi Gervaso e Protaso, 18, 20004 Arluno MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lilly-s-home-arluno
- **sito:** http://www.lillyshome.it/
- **Google Maps:** https://maps.google.com/?cid=15824610147317455628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lilly-s-home-arluno.it.html

### 8. Hotel Rosy
- **id:** `f15b28df-2429-465e-9ec4-9b05bca871bb`
- **source:** onboarding
- **slug:** `hotel-rosy-arluno`
- **città:** Arluno
- **indirizzo:** Via Adua, 25/A, 20004 Arluno MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rosy-arluno
- **sito:** http://www.hotel-rosy.it/
- **Google Maps:** https://maps.google.com/?cid=6987875389248598773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rosy-arluno.it.html

### 9. Motel Ovest
- **id:** `c7e9c306-0c1c-4fda-bcc1-f1b331be672f`
- **source:** onboarding
- **slug:** `motel-ovest-arluno`
- **città:** Arluno
- **indirizzo:** 20009 Strada Statale 11 MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-ovest-arluno
- **sito:** http://www.motelovest.com/
- **Google Maps:** https://maps.google.com/?cid=12617066317002261191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-ovest-arluno.it.html

### 10. San Giacomo Horses & Agriturismo
- **id:** `544c77e2-71fa-406d-b848-3f6c79f38b23`
- **source:** onboarding
- **slug:** `san-giacomo-horses-agriturismo-casorezzo`
- **città:** Arluno
- **indirizzo:** Strada, Cascina S. Giacomo, 20004 Arluno MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-giacomo-horses-agriturismo-casorezzo
- **sito:** http://www.sangiacomohorses.it/
- **Google Maps:** https://maps.google.com/?cid=5460711097672342612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-giacomo-horses-agriturismo-casorezzo.it.html

### 11. Albergo Omnidiet
- **id:** `dec3dda1-0001-4a81-945a-8a43bb91207d`
- **source:** onboarding
- **slug:** `albergo-omnidiet-armeno`
- **città:** Armeno
- **indirizzo:** Via Monte Falò, 8, 28011 Armeno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-omnidiet-armeno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4972553337791455267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-omnidiet-armeno.it.html

### 12. Casa dei Padri
- **id:** `9841ae1a-b2e8-4726-a669-dc6221e834c1`
- **source:** onboarding
- **slug:** `casa-dei-padri-armeno`
- **città:** Armeno
- **indirizzo:** Piazza della Vittoria, 5, 28011 Armeno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-padri-armeno
- **sito:** https://napolit.cyou/casa-dei-padri-id9cc9
- **Google Maps:** https://maps.google.com/?cid=488296236284336944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-padri-armeno.it.html

### 13. Centro Di Spiritualita' Maria Candida
- **id:** `ed3f4453-96a0-4e30-a62e-770d971fb1bc`
- **source:** onboarding
- **slug:** `centro-di-spiritualita-maria-candida-armeno`
- **città:** Armeno
- **indirizzo:** Viale Cadorna, 19, 28011 Armeno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centro-di-spiritualita-maria-candida-armeno
- **sito:** http://www.centromariacandida.it/
- **Google Maps:** https://maps.google.com/?cid=17074610291090126278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centro-di-spiritualita-maria-candida-armeno.it.html

### 14. Hotel Cortese
- **id:** `8e40a98e-e4d5-4504-b37e-d947f5229f90`
- **source:** onboarding
- **slug:** `hotel-cortese-armeno`
- **città:** Armeno
- **indirizzo:** Via II Riviere, 24c, 28011 Armeno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cortese-armeno
- **sito:** http://www.cortesehotel.it/
- **Google Maps:** https://maps.google.com/?cid=2121217150804529029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cortese-armeno.it.html

### 15. Hotel Madonna di Luciago
- **id:** `62350772-a702-4448-86ec-e2c40f6681ab`
- **source:** onboarding
- **slug:** `hotel-madonna-di-luciago-armeno`
- **città:** Armeno
- **indirizzo:** Via Mottarone, 62, 28011 Armeno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-madonna-di-luciago-armeno
- **sito:** http://hotelmadonnadiluciago.com/
- **Google Maps:** https://maps.google.com/?cid=12895055088700141179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-madonna-di-luciago-armeno.it.html

### 16. Le Farfalle di Armeno CIN:IT003006C1PFUA6AR5
- **id:** `b1fe3306-19b3-42f2-93ce-da29e074b4a5`
- **source:** onboarding
- **slug:** `le-farfalle-di-armeno-cin-it003006c1pfua6ar5-armeno`
- **città:** Armeno
- **indirizzo:** Via Farfareno, 14, 28011 Armeno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-farfalle-di-armeno-cin-it003006c1pfua6ar5-armeno
- **sito:** http://www.lefarfallediarmeno.it/
- **Google Maps:** https://maps.google.com/?cid=17740222750249169265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-farfalle-di-armeno-cin-it003006c1pfua6ar5-armeno.it.html

### 17. B&B Coast to Coast - Basilicata
- **id:** `8de568f6-8eb1-4938-bddf-d104a3a20a5d`
- **source:** onboarding
- **slug:** `b-b-coast-to-coast-basilicata-aliano`
- **città:** Armento
- **indirizzo:** Via Pruzio, 8, 85010 Armento PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-coast-to-coast-basilicata-aliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5461429603993892216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-coast-to-coast-basilicata-aliano.it.html

### 18. Hotel Kiris
- **id:** `201c05d0-f2eb-4d7b-88a4-8720c22322c7`
- **source:** onboarding
- **slug:** `hotel-kiris-armento`
- **città:** Armento
- **indirizzo:** 85059 Case Rosse PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kiris-armento
- **sito:** http://www.hotelkiris.it/
- **Google Maps:** https://maps.google.com/?cid=13552183315197765715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kiris-armento.it.html

### 19. Il Borgo Delle Arti
- **id:** `0b961782-09a9-44a7-bd61-17fcd205b08e`
- **source:** onboarding
- **slug:** `il-borgo-delle-arti-armento`
- **città:** Armento
- **indirizzo:** Contrada Itlei, 85010 Armento PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-delle-arti-armento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6393176295952709832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-delle-arti-armento.it.html

### 20. Il Sole di Poggi
- **id:** `a3d3f501-e9a8-495f-9d74-0b5527458a6c`
- **source:** onboarding
- **slug:** `il-sole-di-poggi-armo`
- **città:** Armo
- **indirizzo:** Via S. Lorenzo, 4, 18100 Poggi IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sole-di-poggi-armo
- **sito:** https://www.ilsoledipoggi.it/
- **Google Maps:** https://maps.google.com/?cid=15775502228548776774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sole-di-poggi-armo.it.html

### 21. B&B Zia Chiarina
- **id:** `72bd055a-4fa3-4fc8-8b99-4e08975ae9df`
- **source:** onboarding
- **slug:** `b-b-zia-chiarina-armungia`
- **città:** Armungia
- **indirizzo:** Via Umberto 1°, 25, 09040 San Nicolò Gerrei CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-zia-chiarina-armungia
- **sito:** https://bb-zia-chiarina.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=928422935953599733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-zia-chiarina-armungia.it.html

### 22. Au coeur du village
- **id:** `3c4762b4-b818-42d8-84f1-01b63f44f02c`
- **source:** onboarding
- **slug:** `au-coeur-du-village-arnad`
- **città:** Arnad
- **indirizzo:** Frazione Pied de Ville, 21, 11020 Arnad AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/au-coeur-du-village-arnad
- **sito:** http://www.aucoeurduvillage.it/
- **Google Maps:** https://maps.google.com/?cid=7109657520432646865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/au-coeur-du-village-arnad.it.html

### 23. L' Armanac de Toubie - Hotel & Restaurant
- **id:** `ed8ca0a0-39a2-433b-9622-1dc50c5ddf04`
- **source:** onboarding
- **slug:** `l-armanac-de-toubie-hotel-restaurant-arnad`
- **città:** Arnad
- **indirizzo:** Frazione Clapey, 21, 11020 Arnad AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-armanac-de-toubie-hotel-restaurant-arnad
- **sito:** https://www.larmanac.it/
- **Google Maps:** https://maps.google.com/?cid=2953401507652185363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-armanac-de-toubie-hotel-restaurant-arnad.it.html

### 24. Maison de Noé
- **id:** `276e3d66-79d8-4185-9270-d3eb2598496c`
- **source:** onboarding
- **slug:** `maison-de-noe-arnad`
- **città:** Arnad
- **indirizzo:** Frazione Revie, 11020 Arnad AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-de-noe-arnad
- **sito:** https://maisondenoe.it/
- **Google Maps:** https://maps.google.com/?cid=18160984491496750756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-de-noe-arnad.it.html

### 25. Colle bella vista
- **id:** `d5427e41-98fe-43fd-926c-51f6e097e501`
- **source:** onboarding
- **slug:** `colle-bella-vista-arnara`
- **città:** Arnara
- **indirizzo:** 03027 Colle Alto-porciri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colle-bella-vista-arnara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1931737319428068799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colle-bella-vista-arnara.it.html

### 26. Il Giglio Rooms
- **id:** `5f0c2d5d-bad6-4e80-92d1-d3052c2917df`
- **source:** onboarding
- **slug:** `il-giglio-rooms-arnara`
- **città:** Arnara
- **indirizzo:** Contrada I Rotondi, 4, 03029 Sant'Angelo In Villa-giglio FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giglio-rooms-arnara
- **sito:** https://www.ilgigliorooms.it/
- **Google Maps:** https://maps.google.com/?cid=9245646851142466728&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giglio-rooms-arnara.it.html

### 27. Terrazza sul mare
- **id:** `f75661e6-0566-41cc-9309-e9fbcb20aac3`
- **source:** onboarding
- **slug:** `terrazza-sul-mare-arnasco`
- **città:** Arnasco
- **indirizzo:** Via Genova, Arnasco, SV 22, 17032 Arnasco SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-sul-mare-arnasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1019562280544594550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-sul-mare-arnasco.it.html

### 28. B & B Pozzillo San Rocco
- **id:** `a9ec3791-fb03-4196-9298-ab50393e02e5`
- **source:** onboarding
- **slug:** `b-b-pozzillo-san-rocco-arnesano`
- **città:** Arnesano
- **indirizzo:** Strada vicinale, Via Pozzillo S. Rocco, 13, 73010 Arnesano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pozzillo-san-rocco-arnesano
- **sito:** https://pugliahotel24.it/pozzillo-san-rocco/
- **Google Maps:** https://maps.google.com/?cid=11023751934016577898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pozzillo-san-rocco-arnesano.it.html

### 29. B&B Casa di Anita
- **id:** `8f35339c-c1ca-4164-a708-655ae26616af`
- **source:** onboarding
- **slug:** `b-b-casa-di-anita-arnesano`
- **città:** Arnesano
- **indirizzo:** Via Giuseppe Garibaldi, 73, 73010 Arnesano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-anita-arnesano
- **sito:** http://www.casadianita.it/
- **Google Maps:** https://maps.google.com/?cid=13235459702285448905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-anita-arnesano.it.html

### 30. B&B Comfort Suit
- **id:** `02af2648-fe36-449b-bfcb-14f8e9c5f793`
- **source:** onboarding
- **slug:** `b-b-comfort-suit-arnesano`
- **città:** Arnesano
- **indirizzo:** Via Giacomo Matteotti, 100, 73047 Monteroni di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-comfort-suit-arnesano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17634751386057716520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-comfort-suit-arnesano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
