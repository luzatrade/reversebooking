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

## Batch 146 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Portici
- **id:** `9579c729-42b4-4ec2-b700-2bc164d808ab`
- **source:** onboarding
- **slug:** `hotel-portici-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** Piazza Carlo Emanuele, 47, 12080 Vicoforte Santuario CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-portici-bastia-mondov
- **sito:** http://hotel-portici.org.es/
- **Google Maps:** https://maps.google.com/?cid=7911768543166536365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-portici-bastia-mondov.it.html

### 2. Hotel Ristorante Palazzo Di Mezzo
- **id:** `3bef4262-5a9d-48ad-b197-74faf6532e44`
- **source:** onboarding
- **slug:** `hotel-ristorante-palazzo-di-mezzo-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** Via Garibaldi, 4, 12061 Carrù CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-palazzo-di-mezzo-bastia-mondov
- **sito:** http://www.palazzodimezzo.com/
- **Google Maps:** https://maps.google.com/?cid=14031578023138629083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-palazzo-di-mezzo-bastia-mondov.it.html

### 3. I Perticali
- **id:** `0bdbd35b-14e6-4539-abb0-dec5f3e786af`
- **source:** onboarding
- **slug:** `i-perticali-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** Via Generale Uberto Revelli, 2, 12061 Carrù CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-perticali-bastia-mondov
- **sito:** http://www.iperticali.it/
- **Google Maps:** https://maps.google.com/?cid=6049947735033684283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-perticali-bastia-mondov.it.html

### 4. La Rocca Residence
- **id:** `0336a459-1b0b-4b1e-9ccb-2250deca8689`
- **source:** onboarding
- **slug:** `la-rocca-residence-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** VICOLO DELLA ROCCA, 8, 12061 Carrù CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rocca-residence-bastia-mondov
- **sito:** http://www.laroccadicarru.it/
- **Google Maps:** https://maps.google.com/?cid=17829128971103817124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rocca-residence-bastia-mondov.it.html

### 5. Le Camere del Vascello d'Oro
- **id:** `ff5ac5c2-6d35-4afa-81b9-b847db1e82dd`
- **source:** onboarding
- **slug:** `le-camere-del-vascello-d-oro-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** Via Ospedale, 38, 12061 Carrù CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-del-vascello-d-oro-bastia-mondov
- **sito:** http://www.vascellodoro.it/
- **Google Maps:** https://maps.google.com/?cid=5502336498554354744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-del-vascello-d-oro-bastia-mondov.it.html

### 6. B&B Camere Mariella
- **id:** `850852e6-3535-46aa-9feb-e4f264fd4ae8`
- **source:** onboarding
- **slug:** `b-b-camere-mariella-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** Via Mezzo Miglio, 06083 Bastia Umbra PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-camere-mariella-bastia-umbra
- **sito:** https://www.cameremariella.it/
- **Google Maps:** https://maps.google.com/?cid=2926034576950082074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-camere-mariella-bastia-umbra.it.html

### 7. B&B Il Rifugio
- **id:** `ae7353b9-3c5b-4c5b-b3a3-b83d60b992f0`
- **source:** onboarding
- **slug:** `b-b-il-rifugio-assisi`
- **città:** Bastia Umbra
- **indirizzo:** Via Mario Poletti, 34 (Loc.Ospedalicchio di, 06083 Bastia Umbra PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-rifugio-assisi
- **sito:** https://hotel-detail.eu/b-amp-b-il-rifugio-assisi-italy
- **Google Maps:** https://maps.google.com/?cid=16444463923598378889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-rifugio-assisi.it.html

### 8. Favorita Food&Wine Resort
- **id:** `6eedd982-875c-4acf-84d2-298191442638`
- **source:** onboarding
- **slug:** `favorita-food-wine-resort-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** Via A. Costa, 18/20, 06083 Bastia Umbra PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/favorita-food-wine-resort-bastia-umbra
- **sito:** https://www.favoritaresort.com/?utm_source=gbp&utm_medium=local_map
- **Google Maps:** https://maps.google.com/?cid=6646845896647448381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/favorita-food-wine-resort-bastia-umbra.it.html

### 9. Hotel Il Cammino di Francesco
- **id:** `c21e0148-ac3e-45c1-ae0b-8273f811e3ff`
- **source:** onboarding
- **slug:** `hotel-il-cammino-di-francesco-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** Via Rodolfo Morandi, 2/4, 06083 Ospedalicchio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-cammino-di-francesco-bastia-umbra
- **sito:** http://www.ilcamminodifrancesco.it/
- **Google Maps:** https://maps.google.com/?cid=8604059306567433624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-cammino-di-francesco-bastia-umbra.it.html

### 10. Hotel Mom - Fraz.S.M.degli Angeli
- **id:** `9a21b1db-46a6-4fde-b3b2-8de6994310a5`
- **source:** onboarding
- **slug:** `hotel-mom-fraz-s-m-degli-angeli-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** P.za Dante Alighieri, 3, 06181 Santa Maria degli Angeli PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mom-fraz-s-m-degli-angeli-bastia-umbra
- **sito:** http://www.hotelmomassisi.it/
- **Google Maps:** https://maps.google.com/?cid=349586191210717400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mom-fraz-s-m-degli-angeli-bastia-umbra.it.html

### 11. Hotel Santa Lucia
- **id:** `b0f79d95-ca1b-4588-b277-daa18589f9ee`
- **source:** onboarding
- **slug:** `hotel-santa-lucia-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** Via Ticino, 10, 06083 Bastia Umbra PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-lucia-bastia-umbra
- **sito:** https://www.hotelsantaluciabastia.com/
- **Google Maps:** https://maps.google.com/?cid=12019711805030617879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-lucia-bastia-umbra.it.html

### 12. Hotel Turim
- **id:** `0645f68e-aea5-4a91-a0c1-fd899800d153`
- **source:** onboarding
- **slug:** `hotel-turim-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** Via Campiglione, 3, 06083 Bastia Umbra PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-turim-bastia-umbra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8660229215539834108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-turim-bastia-umbra.it.html

### 13. Il Casale della Fornace
- **id:** `b0a48b54-7c7c-48ed-8a03-eeedbcc2ee72`
- **source:** onboarding
- **slug:** `il-casale-della-fornace-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** Via Enrico Mattei, 4/6, 06083 Bastia Umbra PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-della-fornace-bastia-umbra
- **sito:** http://www.casaledellafornace.it/
- **Google Maps:** https://maps.google.com/?cid=9142966105411303571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-della-fornace-bastia-umbra.it.html

### 14. Le camere di Aisa
- **id:** `280414ed-3660-4e2e-9a16-b8027a9a5127`
- **source:** onboarding
- **slug:** `le-camere-di-aisa-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** Via S. Pio X, 10, 06181 Santa Maria degli Angeli PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-aisa-bastia-umbra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3543508473345477715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-aisa-bastia-umbra.it.html

### 15. MiRa Assisi
- **id:** `91a7c01a-06fb-4fcf-9c1d-a33d3baa7c40`
- **source:** onboarding
- **slug:** `mira-assisi-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** Via della Libertà, 66, 06083 Bastia Umbra PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mira-assisi-bastia-umbra
- **sito:** https://www.mirassisi.it/
- **Google Maps:** https://maps.google.com/?cid=7304098568299951592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mira-assisi-bastia-umbra.it.html

### 16. P&P Assisi Camere
- **id:** `124d413d-9188-4303-8705-2e00917d641a`
- **source:** onboarding
- **slug:** `p-p-assisi-camere-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** Via Fosse Ardeatine, 26, 06083 Bastia Umbra PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/p-p-assisi-camere-bastia-umbra
- **sito:** https://www.assisicamere.com/
- **Google Maps:** https://maps.google.com/?cid=2420366539680826818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/p-p-assisi-camere-bastia-umbra.it.html

### 17. Trattoria Santucci
- **id:** `a6834742-41ba-45d4-9bd4-268065ba0b33`
- **source:** onboarding
- **slug:** `trattoria-santucci-bastia-umbra`
- **città:** Bastia Umbra
- **indirizzo:** Viale Patrono d'Italia, 40, 06181 Santa Maria degli Angeli PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-santucci-bastia-umbra
- **sito:** http://www.cameresantucci.com/
- **Google Maps:** https://maps.google.com/?cid=4960694141610807198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-santucci-bastia-umbra.it.html

### 18. Agriturismo Casa Pelizza
- **id:** `55945da2-0817-42de-be23-17caec870732`
- **source:** onboarding
- **slug:** `agriturismo-casa-pelizza-bastida-pancarana`
- **città:** Bastida Pancarana
- **indirizzo:** Via Carona, 16, 27050 Bastida Pancarana PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-pelizza-bastida-pancarana
- **sito:** http://www.casapelizza.it/
- **Google Maps:** https://maps.google.com/?cid=13999442267217265858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-pelizza-bastida-pancarana.it.html

### 19. Agriturismo Corti della Gualdana
- **id:** `738d1968-146b-4a33-bd27-6c21eabbae8d`
- **source:** onboarding
- **slug:** `agriturismo-corti-della-gualdana-bastida-pancarana`
- **città:** Bastida Pancarana
- **indirizzo:** Strada Gualdana, 15, 27058 Campoferro PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corti-della-gualdana-bastida-pancarana
- **sito:** http://www.gualdana.it/
- **Google Maps:** https://maps.google.com/?cid=10566289271656995835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corti-della-gualdana-bastida-pancarana.it.html

### 20. Lenti Affittacamere
- **id:** `29889f60-59b5-49e1-802c-e074dca1ef37`
- **source:** onboarding
- **slug:** `lenti-affittacamere-bastida-pancarana`
- **città:** Bastida Pancarana
- **indirizzo:** Via del Motodromo, 4, 27040 Castelletto di Branduzzo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lenti-affittacamere-bastida-pancarana
- **sito:** http://www.lentiaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=1511150709581904168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lenti-affittacamere-bastida-pancarana.it.html

### 21. Agriturismo Fattoria Quercia
- **id:** `0b66347b-72f1-4476-af18-340766a0e007`
- **source:** onboarding
- **slug:** `agriturismo-fattoria-quercia-bastiglia`
- **città:** Bastiglia
- **indirizzo:** Via Mulino, 909, 40050 Castello di Serravalle BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fattoria-quercia-bastiglia
- **sito:** https://www.fattoriaquercia.it/
- **Google Maps:** https://maps.google.com/?cid=5975431015378688491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fattoria-quercia-bastiglia.it.html

### 22. Agriturismo Il Bove
- **id:** `c1aa69ce-8561-42c8-af7a-11e6b9adfba3`
- **source:** onboarding
- **slug:** `agriturismo-il-bove-bastiglia`
- **città:** Bastiglia
- **indirizzo:** Via Salimbene da Parma, 115, 42124 Reggio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-bove-bastiglia
- **sito:** http://www.ilbove.it/
- **Google Maps:** https://maps.google.com/?cid=12718110243783798927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-bove-bastiglia.it.html

### 23. Agriturismo La Bellis
- **id:** `7c52d7a0-c827-4a95-ac09-6a06348d81ed`
- **source:** onboarding
- **slug:** `agriturismo-la-bellis-bastiglia`
- **città:** Bastiglia
- **indirizzo:** Unnamed Road,46035, 46035 Comuna Bellis MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-bellis-bastiglia
- **sito:** http://labellis.it/?utm_source=tripadvisor&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=14716804038719004589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-bellis-bastiglia.it.html

### 24. Agriturismo La Lepre Bianca
- **id:** `d01f7ae9-dd3d-4dc4-93dc-a9502a900b82`
- **source:** onboarding
- **slug:** `agriturismo-la-lepre-bianca-bastiglia`
- **città:** Bastiglia
- **indirizzo:** Via di Renazzo, 88, 44045 Renazzo FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-lepre-bianca-bastiglia
- **sito:** http://www.laleprebianca.it/
- **Google Maps:** https://maps.google.com/?cid=14626461887668916400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-lepre-bianca-bastiglia.it.html

### 25. Agriturismo San Polo
- **id:** `988214b9-ad38-4647-9499-bacbdb013159`
- **source:** onboarding
- **slug:** `agriturismo-san-polo-bastiglia`
- **città:** Bastiglia
- **indirizzo:** Via S. Polo, 5, 41014 Castelvetro di Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-polo-bastiglia
- **sito:** http://www.agrisanpolo.it/
- **Google Maps:** https://maps.google.com/?cid=9023917062575179684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-polo-bastiglia.it.html

### 26. B&B Il Naviglio
- **id:** `62d1fe38-1871-4bfe-9a31-aa978b23f6ca`
- **source:** onboarding
- **slug:** `b-b-il-naviglio-bastiglia`
- **città:** Bastiglia
- **indirizzo:** 31, Via Borsara, 41030 Bastiglia MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-naviglio-bastiglia
- **sito:** https://bb-il-naviglio.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=17246475601493039283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-naviglio-bastiglia.it.html

### 27. B&B Quattrol
- **id:** `5dd033c8-9806-41e9-94a9-53b19838308f`
- **source:** onboarding
- **slug:** `b-b-quattrol-bastiglia`
- **città:** Bastiglia
- **indirizzo:** Via S. Clemente Valle, 9/B, 41030 Bastiglia MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-quattrol-bastiglia
- **sito:** http://quattrol.eu/
- **Google Maps:** https://maps.google.com/?cid=1245589120241721167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-quattrol-bastiglia.it.html

### 28. B&B Real Pidkova
- **id:** `71d9b714-3474-427c-8b39-109d727b0db9`
- **source:** onboarding
- **slug:** `b-b-real-pidkova-bastiglia`
- **città:** Bastiglia
- **indirizzo:** Via Canaletto, 34, 41030 Bastiglia MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-real-pidkova-bastiglia
- **sito:** https://acetaiareal.it/bb/
- **Google Maps:** https://maps.google.com/?cid=1108769890823436899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-real-pidkova-bastiglia.it.html

### 29. Il terrazzo sul tramonto - Bastiglia (MO)
- **id:** `9e6f55cc-c07a-4b37-994c-0e7e70d022ea`
- **source:** onboarding
- **slug:** `il-terrazzo-sul-tramonto-bastiglia-mo-bastiglia`
- **città:** Bastiglia
- **indirizzo:** Via Borsara, 9C, 41030 Bastiglia MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-terrazzo-sul-tramonto-bastiglia-mo-bastiglia
- **sito:** https://ilterrazzosultramonto.it/
- **Google Maps:** https://maps.google.com/?cid=17802222973160543313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-terrazzo-sul-tramonto-bastiglia-mo-bastiglia.it.html

### 30. La Barbera Azienda Agrituristica
- **id:** `aeec2688-c059-4398-ad55-a105239fada8`
- **source:** onboarding
- **slug:** `la-barbera-azienda-agrituristica-bastiglia`
- **città:** Bastiglia
- **indirizzo:** Via Lunga, 28, 41014 Castelvetro di Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-barbera-azienda-agrituristica-bastiglia
- **sito:** https://www.agriturismolabarbera.it/
- **Google Maps:** https://maps.google.com/?cid=12858470646392436524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-barbera-azienda-agrituristica-bastiglia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
