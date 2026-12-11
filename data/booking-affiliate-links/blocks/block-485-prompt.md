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

## Batch 485 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B - Althea Etna Garden
- **id:** `8b86722e-e1d4-4b18-92ef-b0811e35a36a`
- **source:** onboarding
- **slug:** `b-b-althea-etna-garden-nicolosi`
- **città:** Nicolosi
- **indirizzo:** Via Nuova, 8, 95030 Nicolosi CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-althea-etna-garden-nicolosi
- **sito:** http://www.altheaetnagarden.it/
- **Google Maps:** https://maps.google.com/?cid=6044005377482872522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-althea-etna-garden-nicolosi.it.html

### 2. B&B La Grotta
- **id:** `9fbb8c2e-5db9-4bc5-827c-644cb8050a45`
- **source:** onboarding
- **slug:** `b-b-la-grotta-nicolosi`
- **città:** Nicolosi
- **indirizzo:** Via Adua, 18, 95030 Nicolosi CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-grotta-nicolosi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17253509001342644669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-grotta-nicolosi.it.html

### 3. B&B La Porta dell'Etna
- **id:** `b0abe304-5561-421b-a372-a33de18ad101`
- **source:** onboarding
- **slug:** `b-b-la-porta-dell-etna-nicolosi`
- **città:** Nicolosi
- **indirizzo:** Via Somma, 107, 95030 Nicolosi CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-porta-dell-etna-nicolosi
- **sito:** http://www.laportadelletna.it/
- **Google Maps:** https://maps.google.com/?cid=6082245213722378330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-porta-dell-etna-nicolosi.it.html

### 4. B&B La Rena Rossa
- **id:** `f7fef331-c3c7-4dfb-8442-7c594b8a82a3`
- **source:** onboarding
- **slug:** `b-b-la-rena-rossa-nicolosi`
- **città:** Nicolosi
- **indirizzo:** Via Luigi Capuana, 6a, 95030 Nicolosi CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-rena-rossa-nicolosi
- **sito:** http://www.bblarenarossanicolosi.com/
- **Google Maps:** https://maps.google.com/?cid=11131740132681464829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-rena-rossa-nicolosi.it.html

### 5. Bed and Breakfast Tomaselli
- **id:** `0aba5b85-5d0f-4b7f-abba-048097a6ab96`
- **source:** onboarding
- **slug:** `bed-and-breakfast-tomaselli-nicolosi`
- **città:** Nicolosi
- **indirizzo:** Via Giovanni Verga, 39, 95030 Nicolosi CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-tomaselli-nicolosi
- **sito:** http://www.bebtomaselli.it/
- **Google Maps:** https://maps.google.com/?cid=10657569446541821694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-tomaselli-nicolosi.it.html

### 6. Etna Petit Relais
- **id:** `32c8aba6-c385-4ed9-a3f6-d040b5cefc8c`
- **source:** onboarding
- **slug:** `etna-petit-relais-nicolosi`
- **città:** Nicolosi
- **indirizzo:** Via Monpeluso, 28, 95030 Nicolosi CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/etna-petit-relais-nicolosi
- **sito:** https://etnapetitresort.com/
- **Google Maps:** https://maps.google.com/?cid=18359885542745061568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/etna-petit-relais-nicolosi.it.html

### 7. EtnaSpecial
- **id:** `2a89a428-8076-4b6b-957d-5f3fa731925a`
- **source:** onboarding
- **slug:** `etnaspecial-nicolosi`
- **città:** Nicolosi
- **indirizzo:** Via Martiri d'Ungheria, 73, 95030 Nicolosi CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/etnaspecial-nicolosi
- **sito:** https://etnaspecial.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=10949278054442594337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/etnaspecial-nicolosi.it.html

### 8. Il Borghetto di San Giuseppe Etna Rooms & Apartments
- **id:** `e0f22b1e-28cc-4fb0-a4cb-932364dc5e1c`
- **source:** onboarding
- **slug:** `il-borghetto-di-san-giuseppe-etna-rooms-apartmen-nicolosi`
- **città:** Nicolosi
- **indirizzo:** Via Vincenzo Bellini, 1, 95030 Nicolosi CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borghetto-di-san-giuseppe-etna-rooms-apartmen-nicolosi
- **sito:** http://www.ilborghettodisangiuseppe.com/
- **Google Maps:** https://maps.google.com/?cid=5372559049427195381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borghetto-di-san-giuseppe-etna-rooms-apartmen-nicolosi.it.html

### 9. Rifugio Giovanni Sapienza
- **id:** `5c224080-1876-4452-9369-51f117e93662`
- **source:** onboarding
- **slug:** `rifugio-giovanni-sapienza-nicolosi`
- **città:** Nicolosi
- **indirizzo:** Piazzale Rifugio Sapienza, 95030 Nicolosi CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-giovanni-sapienza-nicolosi
- **sito:** http://www.rifugiosapienza.com/
- **Google Maps:** https://maps.google.com/?cid=13545105923542271219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-giovanni-sapienza-nicolosi.it.html

### 10. Affittacamere Sikelìa
- **id:** `cf560eed-55b3-466d-9eb6-3ae2058c6a18`
- **source:** onboarding
- **slug:** `affittacamere-sikelia-nicosia`
- **città:** Nicosia
- **indirizzo:** Via Umberto I, 28, 94014 Nicosia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-sikelia-nicosia
- **sito:** http://www.grandipgroup.com/
- **Google Maps:** https://maps.google.com/?cid=11167765487169696856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-sikelia-nicosia.it.html

### 11. Agriturismo La Stragola
- **id:** `a58e4021-8718-4c7f-8b97-eddb3477615a`
- **source:** onboarding
- **slug:** `agriturismo-la-stragola-nicosia`
- **città:** Nicosia
- **indirizzo:** Contrada Mercadante, 94014 Nicosia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-stragola-nicosia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16763869078103853354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-stragola-nicosia.it.html

### 12. B&B Al Centro Nicosia
- **id:** `eb8c3818-e14c-45e0-bb88-ed304b378cb2`
- **source:** onboarding
- **slug:** `b-b-al-centro-nicosia-nicosia`
- **città:** Nicosia
- **indirizzo:** vicolo Li Destri, 3, 94014 Nicosia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-centro-nicosia-nicosia
- **sito:** https://www.booking.com/Share-WabvqN
- **Google Maps:** https://maps.google.com/?cid=9084407603149824176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-centro-nicosia-nicosia.it.html

### 13. B&B San Francesco
- **id:** `8f5467d2-b0a1-45b4-8920-8b96f882faf6`
- **source:** onboarding
- **slug:** `b-b-san-francesco-nicosia`
- **città:** Nicosia
- **indirizzo:** Via Santa Elia, 39, 94014 Nicosia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-francesco-nicosia
- **sito:** http://b-b-san-francesco.com.es/
- **Google Maps:** https://maps.google.com/?cid=14157761688583126957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-francesco-nicosia.it.html

### 14. Baglio San Pietro
- **id:** `03ccc82d-ab7a-4932-8232-3c3c68c5be12`
- **source:** onboarding
- **slug:** `baglio-san-pietro-nicosia`
- **città:** Nicosia
- **indirizzo:** Via Panotto, 94014 Nicosia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-san-pietro-nicosia
- **sito:** https://www.bagliopietro.com/
- **Google Maps:** https://maps.google.com/?cid=47596270833466906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-san-pietro-nicosia.it.html

### 15. Casa al Duomo
- **id:** `faf6b929-0ce3-47fb-a688-20c389f1ec71`
- **source:** onboarding
- **slug:** `casa-al-duomo-nicosia`
- **città:** Nicosia
- **indirizzo:** Piazzetta Leone II, 7, 94014 Nicosia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-al-duomo-nicosia
- **sito:** https://www.casaalduomo.it/
- **Google Maps:** https://maps.google.com/?cid=14196421116851118689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-al-duomo-nicosia.it.html

### 16. La Madonnina
- **id:** `d6c3ab8f-6e5a-48d1-a5b1-04a813150e9a`
- **source:** onboarding
- **slug:** `la-madonnina-nicosia`
- **città:** Nicosia
- **indirizzo:** Via Sant'Agata, 94014 Nicosia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-madonnina-nicosia
- **sito:** http://www.grandipgroup.com/
- **Google Maps:** https://maps.google.com/?cid=14382867241183412935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-madonnina-nicosia.it.html

### 17. La Rocca
- **id:** `d5c2c4d8-6e0e-450d-b15f-dc62c382d544`
- **source:** onboarding
- **slug:** `la-rocca-castel-di-lucio`
- **città:** Nicosia
- **indirizzo:** Via S. Antonio Abate, 9, 94014 Nicosia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rocca-castel-di-lucio
- **sito:** http://www.grandipgroup.com/
- **Google Maps:** https://maps.google.com/?cid=17830054122937113884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rocca-castel-di-lucio.it.html

### 18. Soleil Affittacamere
- **id:** `bf2227d3-2dcd-4bb6-a53f-9980c2257adf`
- **source:** onboarding
- **slug:** `soleil-affittacamere-nicosia`
- **città:** Nicosia
- **indirizzo:** Via Sant'Agata, 42, 94014 Nicosia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soleil-affittacamere-nicosia
- **sito:** https://www.vacanze-24.it/soleil/
- **Google Maps:** https://maps.google.com/?cid=4273318159462855286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soleil-affittacamere-nicosia.it.html

### 19. B&b il baglio
- **id:** `ff610003-31c0-4f98-a8a2-917b690ac0e7`
- **source:** onboarding
- **slug:** `b-b-il-baglio-candidoni`
- **città:** Nicotera
- **indirizzo:** Via Baglio, 7, 89844 Nicotera VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-baglio-candidoni
- **sito:** https://www.booking.com/hotel/it/b-amp-b-il-baglio.it.html?aid=376372;label=it-5Srxg0e1twJI_ryrey2UnQS267778030993:pl:ta:p1:p22.563.000:ac:ap:neg:fi:tikwd-65526620:lp21233:li:dec:dm:ppccp=UmFuZG9tSVYkc2RlIyh9YVcLb15uXY9drDRMbmnr9EE;sid=431058c1e9cdf768f24e4c16ce44c092;dest_id=-123047;dest_type=city;dist=0;group_adults=2;group_children=0;hapos=1;hpos=1;no_rooms=1;room1=A,A;sb_price_type=total;sr_order=popularity;srepoch=1591890332;srpvid=5aa66ecdc179003a;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=5595359704458655504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-baglio-candidoni.it.html

### 20. San Giuseppe
- **id:** `6c4c5d39-48a0-4175-8c72-1e88002c5750`
- **source:** onboarding
- **slug:** `san-giuseppe-anoia`
- **città:** Nicotera
- **indirizzo:** Via del Popolo, 11, 89844 Nicotera VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-giuseppe-anoia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12383920788106547793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-giuseppe-anoia.it.html

### 21. Locanda Ferrante Con Camere
- **id:** `8358ae1e-0040-4a4b-832c-8603a3692272`
- **source:** onboarding
- **slug:** `locanda-ferrante-con-camere-niella-belbo`
- **città:** Niella Belbo
- **indirizzo:** Piazza S. Giorgio, 4, 12050 Niella Belbo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ferrante-con-camere-niella-belbo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3924625244309166598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ferrante-con-camere-niella-belbo.it.html

### 22. Agriturismo Bressani
- **id:** `56717c9b-8209-430d-8962-58b0315da3ea`
- **source:** onboarding
- **slug:** `agriturismo-bressani-nimis`
- **città:** Nimis
- **indirizzo:** Via dei Conti, 23, 33045 Nimis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bressani-nimis
- **sito:** http://www.agriturismobressani.it/
- **Google Maps:** https://maps.google.com/?cid=18136981401319898472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bressani-nimis.it.html

### 23. Albergo Al Trieste
- **id:** `7322c7cd-7521-4c42-abff-920d5341a807`
- **source:** onboarding
- **slug:** `albergo-al-trieste-nimis`
- **città:** Nimis
- **indirizzo:** Piazza XXIX Settembre, 29, 33045 Nimis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-trieste-nimis
- **sito:** https://nexus.al-chemist.it/altriestenimis
- **Google Maps:** https://maps.google.com/?cid=6497670481510258454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-trieste-nimis.it.html

### 24. I Comelli Agriturismo
- **id:** `94c8eba1-e007-4d12-8d4a-c4e60e9826f3`
- **source:** onboarding
- **slug:** `i-comelli-agriturismo-nimis`
- **città:** Nimis
- **indirizzo:** Largo Armando Diaz, 8, 33045 Nimis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-comelli-agriturismo-nimis
- **sito:** http://www.icomelli.com/
- **Google Maps:** https://maps.google.com/?cid=7064864604385072117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-comelli-agriturismo-nimis.it.html

### 25. L'Oro do Nonna Adele
- **id:** `fe741836-a0e3-433d-a7bb-262aa7a2f680`
- **source:** onboarding
- **slug:** `l-oro-do-nonna-adele-nimis`
- **città:** Nimis
- **indirizzo:** 67CC+8M, 33045 Nimis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oro-do-nonna-adele-nimis
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10755979552735615266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oro-do-nonna-adele-nimis.it.html

### 26. Ramandolo club
- **id:** `b411b5b2-8041-4e85-8aa5-73c120a9ec37`
- **source:** onboarding
- **slug:** `ramandolo-club-nimis`
- **città:** Nimis
- **indirizzo:** Via del Borgo, 12, 33045 Nimis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ramandolo-club-nimis
- **sito:** http://www.ramandoloclub.it/
- **Google Maps:** https://maps.google.com/?cid=4053134945849398482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ramandolo-club-nimis.it.html

### 27. Home D&D
- **id:** `fad34716-b835-42da-8bbe-4445ae32bd5b`
- **source:** onboarding
- **slug:** `home-d-d-acate`
- **città:** Niscemi
- **indirizzo:** SP11, 93015 Niscemi CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home-d-d-acate
- **sito:** http://www.affittacamereniscemi.it/
- **Google Maps:** https://maps.google.com/?cid=5783759211997585980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home-d-d-acate.it.html

### 28. B&B Diamante
- **id:** `880a0d76-c985-45c1-a0f7-b1c14a6ed17c`
- **source:** onboarding
- **slug:** `b-b-diamante-nissoria`
- **città:** Nissoria
- **indirizzo:** Località Contrada Cannolo-Picinosi snc, 94010 Nissoria EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-diamante-nissoria
- **sito:** http://bnb-diamante.com.es/
- **Google Maps:** https://maps.google.com/?cid=754959056773384571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-diamante-nissoria.it.html

### 29. B&B La Perla Nera
- **id:** `ef74e50b-981d-45f9-afc6-6fddf9baa47d`
- **source:** onboarding
- **slug:** `b-b-la-perla-nera-nissoria`
- **città:** Nissoria
- **indirizzo:** C/da Picinosi, snc, 94010 Nissoria EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-perla-nera-nissoria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15140469076583650286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-perla-nera-nissoria.it.html

### 30. Allegro Holiday
- **id:** `d62738bc-361b-4798-bf6e-b18842ceb339`
- **source:** onboarding
- **slug:** `allegro-holiday-bergamasco`
- **città:** Nizza Monferrato
- **indirizzo:** Strada Baglio, Regione Croci, 66, 14049 Nizza Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/allegro-holiday-bergamasco
- **sito:** http://www.allegroholiday.com/
- **Google Maps:** https://maps.google.com/?cid=4271938983696721112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/allegro-holiday-bergamasco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
