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

## Batch 366 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel President
- **id:** `5f96b123-fc29-435e-85d5-d966ab2c8bf6`
- **source:** onboarding
- **slug:** `hotel-president-correggio`
- **città:** Correggio
- **indirizzo:** Via Don Giovanni Minzoni, 61, 42015 Correggio RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-president-correggio
- **sito:** http://www.hotelpresident.re.it/
- **Google Maps:** https://maps.google.com/?cid=15671817041286773810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-president-correggio.it.html

### 2. La Perla del Mercante B&B
- **id:** `a5faf6b1-9474-4c07-9274-afc1dac648b4`
- **source:** onboarding
- **slug:** `la-perla-del-mercante-b-b-correggio`
- **città:** Correggio
- **indirizzo:** Via Mercanti, 6, 42015 Correggio RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-perla-del-mercante-b-b-correggio
- **sito:** https://www.laperladelmercante.it/
- **Google Maps:** https://maps.google.com/?cid=16575476730950879813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-perla-del-mercante-b-b-correggio.it.html

### 3. Albergo Fattoria Sant'Anna
- **id:** `0e19f4c0-79e2-4268-833c-d0ece4236ec8`
- **source:** onboarding
- **slug:** `albergo-fattoria-sant-anna-correzzola`
- **città:** Correzzola
- **indirizzo:** Via Giotto, 37/1, 35020 Correzzola PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-fattoria-sant-anna-correzzola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8280662189906738522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-fattoria-sant-anna-correzzola.it.html

### 4. Azienda Agricola Fondo san Benedetto
- **id:** `998e41ba-ff95-4374-969f-2ed676def1e6`
- **source:** onboarding
- **slug:** `azienda-agricola-fondo-san-benedetto-correzzola`
- **città:** Correzzola
- **indirizzo:** Via Pegolotte, 2, 35020 Correzzola PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-fondo-san-benedetto-correzzola
- **sito:** https://agriturismo-fondo-san-benedetto.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=7766600973618145788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-fondo-san-benedetto-correzzola.it.html

### 5. Casolare La Quercia
- **id:** `0684037e-093a-4a2b-9abe-05ca18f4b13a`
- **source:** onboarding
- **slug:** `casolare-la-quercia-correzzola`
- **città:** Correzzola
- **indirizzo:** Via Lovo, 5, 35020 Correzzola PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casolare-la-quercia-correzzola
- **sito:** https://hiol.it/laquercia/index.asp
- **Google Maps:** https://maps.google.com/?cid=5672223705972215992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casolare-la-quercia-correzzola.it.html

### 6. Hotel La Corte
- **id:** `b5d8e1d4-6b85-4b01-9c3d-ac7cef76b601`
- **source:** onboarding
- **slug:** `hotel-la-corte-correzzola`
- **città:** Correzzola
- **indirizzo:** Via Petite Forêt, 6, 35020 Correzzola PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-corte-correzzola
- **sito:** http://www.lacortehotel.info/
- **Google Maps:** https://maps.google.com/?cid=11210041926700500169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-corte-correzzola.it.html

### 7. Villabruna
- **id:** `888e318d-66ec-4725-a722-35c51f008ff0`
- **source:** onboarding
- **slug:** `villabruna-correzzola`
- **città:** Correzzola
- **indirizzo:** Via Frapiero, 3, 35020 Correzzola PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villabruna-correzzola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14994894723719264451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villabruna-correzzola.it.html

### 8. Villa Natura affittacamere & glampingdome
- **id:** `434d19ff-0ba2-4545-bb55-b3d2a866b07a`
- **source:** onboarding
- **slug:** `villa-natura-affittacamere-glampingdome-corropoli`
- **città:** Corropoli
- **indirizzo:** via G. Falcone, 5, 64013 Corropoli TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-natura-affittacamere-glampingdome-corropoli
- **sito:** http://www.villanaturaglampingdome.it/
- **Google Maps:** https://maps.google.com/?cid=5613436507831957764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-natura-affittacamere-glampingdome-corropoli.it.html

### 9. Casa Giulia Navigli Affittacamere
- **id:** `027be738-b9b1-4962-8a21-fc39a3ff08e0`
- **source:** onboarding
- **slug:** `casa-giulia-navigli-affittacamere-corsico`
- **città:** Corsico
- **indirizzo:** Via IV Novembre, 39/A, 20094 Corsico MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-giulia-navigli-affittacamere-corsico
- **sito:** http://www.navigliaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=12528889577128645197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-giulia-navigli-affittacamere-corsico.it.html

### 10. Hotel Kristall
- **id:** `bf778344-1665-42ed-b59b-6b470b77d8ec`
- **source:** onboarding
- **slug:** `hotel-kristall-corsico`
- **città:** Corsico
- **indirizzo:** Via Generale Antonio Cantore, 6, 20094 Corsico MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kristall-corsico
- **sito:** https://www.kristallcorsico.it/
- **Google Maps:** https://maps.google.com/?cid=6713302996559568300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kristall-corsico.it.html

### 11. Lusi è in Collina
- **id:** `0e97ebed-20e3-42af-9290-4468a569a2be`
- **source:** onboarding
- **slug:** `lusi-e-in-collina-cortandone`
- **città:** Cortandone
- **indirizzo:** via del, Via Bricco Cisero, 6, 14013 Cortandone AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lusi-e-in-collina-cortandone
- **sito:** https://lusincollina.com/
- **Google Maps:** https://maps.google.com/?cid=11198140944979275221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lusi-e-in-collina-cortandone.it.html

### 12. 'l piasì
- **id:** `095d8b95-8503-46bb-9b3c-7874f7e957a6`
- **source:** onboarding
- **slug:** `l-piasi-cortanze`
- **città:** Cortanze
- **indirizzo:** Via Boranco, 2, 14020 Cortanze AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-piasi-cortanze
- **sito:** https://lpiasi.it/
- **Google Maps:** https://maps.google.com/?cid=6774496201963155729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-piasi-cortanze.it.html

### 13. Agriturismo la Luna Nera
- **id:** `5f63b580-f9ab-4192-86b4-9d20f32ba214`
- **source:** onboarding
- **slug:** `agriturismo-la-luna-nera-cortazzone`
- **città:** Cortazzone
- **indirizzo:** Via Cascinetta, 25, 14010 Cortazzone AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-luna-nera-cortazzone
- **sito:** http://www.agriturismolalunanera.com/
- **Google Maps:** https://maps.google.com/?cid=16576924294926360477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-luna-nera-cortazzone.it.html

### 14. B&B Bricco dei Ciliegi
- **id:** `84ffb6db-c675-4d83-9f0d-80199c3d8e8e`
- **source:** onboarding
- **slug:** `b-b-bricco-dei-ciliegi-cortazzone`
- **città:** Cortazzone
- **indirizzo:** Via Del Negro, 22, 14010 Cortazzone AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bricco-dei-ciliegi-cortazzone
- **sito:** https://www.briccodeiciliegi.com/
- **Google Maps:** https://maps.google.com/?cid=3592654279942745099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bricco-dei-ciliegi-cortazzone.it.html

### 15. La Cà Cita
- **id:** `bf840bbc-ab46-4d5a-ab88-acec30586288`
- **source:** onboarding
- **slug:** `la-ca-cita-cortazzone`
- **città:** Cortazzone
- **indirizzo:** Via Montà, 5, 14010 Cortazzone AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ca-cita-cortazzone
- **sito:** http://www.lacacita.it/
- **Google Maps:** https://maps.google.com/?cid=6155178773864508998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ca-cita-cortazzone.it.html

### 16. Borgo Santa Giulia
- **id:** `b6bad70e-45eb-4f64-b641-3eb55bcaa55c`
- **source:** onboarding
- **slug:** `borgo-santa-giulia-corte-franca`
- **città:** Corte Franca
- **indirizzo:** Via Brescia, 3, 25040 Corte Franca BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-santa-giulia-corte-franca
- **sito:** https://borgosantagiulia.it/
- **Google Maps:** https://maps.google.com/?cid=9930644160198037054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-santa-giulia-corte-franca.it.html

### 17. La Terrazza Sulle Vigne
- **id:** `7094d4ca-8aa9-4a89-ad0d-6ce69ca15d2f`
- **source:** onboarding
- **slug:** `la-terrazza-sulle-vigne-corte-franca`
- **città:** Corte Franca
- **indirizzo:** Via Sant' Afra, 8, 25040 Corte Franca BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-sulle-vigne-corte-franca
- **sito:** https://www.laterrazzasullevigne.com/
- **Google Maps:** https://maps.google.com/?cid=16906145992734110694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-sulle-vigne-corte-franca.it.html

### 18. Solive Franciacorta
- **id:** `c4889321-9a87-4dd5-a363-ccdf07a73b2c`
- **source:** onboarding
- **slug:** `solive-franciacorta-corte-franca`
- **città:** Corte Franca
- **indirizzo:** Via Calvarole, 15, 25040 Corte Franca BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/solive-franciacorta-corte-franca
- **sito:** http://www.solive.it/
- **Google Maps:** https://maps.google.com/?cid=16587733522466611892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/solive-franciacorta-corte-franca.it.html

### 19. B&B Mulino di Prada
- **id:** `8bb0c57a-2885-4a79-ad81-3436daf855bc`
- **source:** onboarding
- **slug:** `b-b-mulino-di-prada-abbadia-cerreto`
- **città:** Corte Palasio
- **indirizzo:** Cascina Bastia, 5, 26834 Corte Palasio (LO)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mulino-di-prada-abbadia-cerreto
- **sito:** http://www.mulinodiprada.com/
- **Google Maps:** https://maps.google.com/?cid=10009845978983669942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mulino-di-prada-abbadia-cerreto.it.html

### 20. Hotel Centrale
- **id:** `7169e3c0-9721-4f81-a0ac-69bce2faee43`
- **source:** onboarding
- **slug:** `hotel-centrale-cortemaggiore`
- **città:** Cortemaggiore
- **indirizzo:** Largo Umberto I, 29016 Cortemaggiore PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-cortemaggiore
- **sito:** https://www.hotelspretorian.com/hotel-cremona-viale/
- **Google Maps:** https://maps.google.com/?cid=566025152686102207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-cortemaggiore.it.html

### 21. Hotel Trepiasì
- **id:** `3c4f7247-b87a-427e-9897-d2d444e7cbed`
- **source:** onboarding
- **slug:** `hotel-trepiasi-cortemilia`
- **città:** Cortemilia
- **indirizzo:** Viale Guglielmo Marconi, 1, 12074 Cortemilia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trepiasi-cortemilia
- **sito:** https://www.trepiasi.com/hotel/
- **Google Maps:** https://maps.google.com/?cid=12628793741828452109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trepiasi-cortemilia.it.html

### 22. Villa San Carlo
- **id:** `b356addc-cac5-4af9-9076-ed693ec429ec`
- **source:** onboarding
- **slug:** `villa-san-carlo-cortemilia`
- **città:** Cortemilia
- **indirizzo:** Corso Divisioni Alpine, 41, 12074 Cortemilia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-san-carlo-cortemilia
- **sito:** http://www.hotelsancarlo.it/
- **Google Maps:** https://maps.google.com/?cid=11256983208117241322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-san-carlo-cortemilia.it.html

### 23. Albergo Miramonti
- **id:** `bd021bcb-cfdf-478a-b0b7-d0517ba15387`
- **source:** onboarding
- **slug:** `albergo-miramonti-aprica`
- **città:** Corteno Golgi
- **indirizzo:** Via Libertà, 11, 25040 Corteno Golgi BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-miramonti-aprica
- **sito:** http://www.miramonticorteno.com/
- **Google Maps:** https://maps.google.com/?cid=6466104390194259724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-miramonti-aprica.it.html

### 24. Ancora Cortina
- **id:** `22027a2a-edd6-4b81-8b91-8d42ff4823d3`
- **source:** onboarding
- **slug:** `ancora-cortina-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Corso Italia, 62, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ancora-cortina-cortina-d-ampezzo
- **sito:** https://www.ancoracortina.com/
- **Google Maps:** https://maps.google.com/?cid=14878098343130167377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ancora-cortina-cortina-d-ampezzo.it.html

### 25. B&B HOTEL Passo Tre Croci Cortina
- **id:** `5d6c1ad5-a0b2-4604-9aec-a21b83c408e0`
- **source:** onboarding
- **slug:** `b-b-hotel-passo-tre-croci-cortina-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** SR48, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-passo-tre-croci-cortina-cortina-d-ampezzo
- **sito:** https://www.hotel-bb.com/it/hotel/passo-tre-croci-cortina?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=15286287336974361731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-passo-tre-croci-cortina-cortina-d-ampezzo.it.html

### 26. Bed and Breakfast Monte Rite
- **id:** `1ee14cb4-9b22-4386-98b3-d48f6992f563`
- **source:** onboarding
- **slug:** `bed-and-breakfast-monte-rite-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Nazionale, 34, 32040 Vodo di Cadore BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-monte-rite-cortina-d-ampezzo
- **sito:** https://www.bed-and-breakfast.it/it/veneto/bb-monte-rite-vodo-di-cadore/27449
- **Google Maps:** https://maps.google.com/?cid=7534333201216332063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-monte-rite-cortina-d-ampezzo.it.html

### 27. Cristallo Resort & Spa
- **id:** `c0cc4880-34be-435d-8dcc-1b61730067e4`
- **source:** onboarding
- **slug:** `cristallo-resort-spa-cortina-dampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Rinaldo Menardi, 42, 32043 Cortina d'Ampezzo (BL), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cristallo-resort-spa-cortina-dampezzo
- **sito:** https://www.cristallo.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Cristallo%20Resort%20%26%20Spa%2046.54111%2012.144402
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cristallo-resort-spa-cortina-dampezzo.it.html

### 28. Eight Cortina
- **id:** `49b7d85e-3d37-4732-b93b-a643028edada`
- **source:** onboarding
- **slug:** `eight-cortina-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Corso Italia, 207, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eight-cortina-cortina-d-ampezzo
- **sito:** https://cortina.eighthotels.it/
- **Google Maps:** https://maps.google.com/?cid=2946967093510949542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eight-cortina-cortina-d-ampezzo.it.html

### 29. Faloria Mountain Spa Resort
- **id:** `eb79644d-7a62-4bce-b3b6-c7fbac2478c4`
- **source:** onboarding
- **slug:** `faloria-mountain-spa-resort-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Località Zuel di Sopra, 46, 32043 Cortina d'Ampezzo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/faloria-mountain-spa-resort-cortina-d-ampezzo
- **sito:** http://www.faloriasparesort.com/
- **Google Maps:** https://maps.google.com/?cid=8762992742045353398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/faloria-mountain-spa-resort-cortina-d-ampezzo.it.html

### 30. Fiori Cuco B&B
- **id:** `120ef32c-cd29-48bf-9667-2102df9d6b29`
- **source:** onboarding
- **slug:** `fiori-cuco-b-b-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Serdes, 58, 32046 Serdes BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fiori-cuco-b-b-cortina-d-ampezzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=35486877326616248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fiori-cuco-b-b-cortina-d-ampezzo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
