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

## Batch 407 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Borgo Cortese
- **id:** `f41ba986-d441-4c90-8414-637068292a22`
- **source:** onboarding
- **slug:** `b-b-borgo-cortese-gavi`
- **città:** Gavi
- **indirizzo:** Via XX Settembre, 9R, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-cortese-gavi
- **sito:** http://www.borgocortese.it/
- **Google Maps:** https://maps.google.com/?cid=10713609164663542248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-cortese-gavi.it.html

### 2. Casa Lidia Gavi
- **id:** `cdb60ba3-6967-4b77-9176-9372e1d30ff8`
- **source:** onboarding
- **slug:** `casa-lidia-gavi-gavi`
- **città:** Gavi
- **indirizzo:** Frazione Rovereto, 65, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-lidia-gavi-gavi
- **sito:** https://www.casalidiagavi.it/
- **Google Maps:** https://maps.google.com/?cid=12686483415578640425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-lidia-gavi-gavi.it.html

### 3. Casale Milleseicento
- **id:** `cb89ac22-ec61-46f3-9efa-6efc2592cfc6`
- **source:** onboarding
- **slug:** `casale-milleseicento-gavi`
- **città:** Gavi
- **indirizzo:** Via Serravalle, 68, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-milleseicento-gavi
- **sito:** http://www.casalemilleseicento.com/
- **Google Maps:** https://maps.google.com/?cid=4393240308981869096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-milleseicento-gavi.it.html

### 4. Cascina Angela
- **id:** `2c5c67c2-65bb-45a4-affa-a46eb70a9f84`
- **source:** onboarding
- **slug:** `cascina-angela-gavi`
- **città:** Gavi
- **indirizzo:** SP168, 7, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-angela-gavi
- **sito:** http://gavi-alloggi.com.es/
- **Google Maps:** https://maps.google.com/?cid=15206591810577484023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-angela-gavi.it.html

### 5. Hotel Al Castello
- **id:** `a0a72813-24ac-4f91-9bcd-75763b030f9f`
- **source:** onboarding
- **slug:** `hotel-al-castello-gavi`
- **città:** Gavi
- **indirizzo:** Piazza Dante Alighieri, 11/R, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-castello-gavi
- **sito:** http://www.hotelalcastello.net/
- **Google Maps:** https://maps.google.com/?cid=6729093076217002929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-castello-gavi.it.html

### 6. L'Ostelliere Hotel
- **id:** `584e8ba2-4a3e-442e-b702-00beb65a0a76`
- **source:** onboarding
- **slug:** `l-ostelliere-hotel-busalla`
- **città:** Gavi
- **indirizzo:** Frazione Monterotondo, 56, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ostelliere-hotel-busalla
- **sito:** http://www.ostelliere.it/
- **Google Maps:** https://maps.google.com/?cid=13129110758035082493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ostelliere-hotel-busalla.it.html

### 7. Locanda La Raia
- **id:** `bee9cc2b-5090-4dff-984a-20b602904236`
- **source:** onboarding
- **slug:** `locanda-la-raia-gavi`
- **città:** Gavi
- **indirizzo:** Località Lomellina, 26, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-raia-gavi
- **sito:** http://locandalaraia.it/
- **Google Maps:** https://maps.google.com/?cid=11360638151474577360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-raia-gavi.it.html

### 8. Residence "il Grappolo di Gavi"
- **id:** `578b05b2-03b1-49ec-b40e-3dd7c6812a7a`
- **source:** onboarding
- **slug:** `residence-il-grappolo-di-gavi-gavi`
- **città:** Gavi
- **indirizzo:** Località Fabbrica, 3, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-il-grappolo-di-gavi-gavi
- **sito:** http://www.ilgrappolodigavi.com/
- **Google Maps:** https://maps.google.com/?cid=18084705142674532231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-il-grappolo-di-gavi-gavi.it.html

### 9. Tenuta Cascina Marenco
- **id:** `0c440da0-eb64-499d-a65f-e38eeefdb4bc`
- **source:** onboarding
- **slug:** `tenuta-cascina-marenco-gavi`
- **città:** Gavi
- **indirizzo:** 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-cascina-marenco-gavi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=378412243647501367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-cascina-marenco-gavi.it.html

### 10. Villa Sparina Resort
- **id:** `7cfa0711-31b9-4e97-b17a-d3ad57dedb74`
- **source:** onboarding
- **slug:** `villa-sparina-resort-gavi`
- **città:** Gavi
- **indirizzo:** Frazione Monterotondo, 56, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sparina-resort-gavi
- **sito:** https://www.villasparinaresort.it/it
- **Google Maps:** https://maps.google.com/?cid=6776790296850205716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sparina-resort-gavi.it.html

### 11. Vista sul forte
- **id:** `5aec3160-eaf7-47b1-ac21-5fc0f224996a`
- **source:** onboarding
- **slug:** `vista-sul-forte-gavi`
- **città:** Gavi
- **indirizzo:** Localita zerbetta 66, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vista-sul-forte-gavi
- **sito:** http://www.vistasulforte.com/
- **Google Maps:** https://maps.google.com/?cid=10998185324131829417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vista-sul-forte-gavi.it.html

### 12. B&B Il Nido Al Lago
- **id:** `0d5075e3-22cb-4f9c-af78-03c4b19cd30b`
- **source:** onboarding
- **slug:** `b-b-il-nido-al-lago-gavirate`
- **città:** Gavirate
- **indirizzo:** Via Preja, 17, 21026 Gavirate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-nido-al-lago-gavirate
- **sito:** http://www.ilnidoallago.it/
- **Google Maps:** https://maps.google.com/?cid=11004512318731362833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-nido-al-lago-gavirate.it.html

### 13. B&B La Casa Rossa
- **id:** `fa511ec0-e230-494c-8086-e441d26896b5`
- **source:** onboarding
- **slug:** `b-b-la-casa-rossa-gavirate`
- **città:** Gavirate
- **indirizzo:** Via Vignacce, 24, 21026 Gavirate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-rossa-gavirate
- **sito:** https://www.lacasarossagavirate.it/
- **Google Maps:** https://maps.google.com/?cid=2254606175091122196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-rossa-gavirate.it.html

### 14. Bed & Breakfast La Folaga
- **id:** `2e0235b9-68d6-4008-be59-4d7c456b723e`
- **source:** onboarding
- **slug:** `bed-breakfast-la-folaga-gavirate`
- **città:** Gavirate
- **indirizzo:** Via Vignacce, 42/a, 21026 Gavirate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-folaga-gavirate
- **sito:** https://www.lafolaga-gavirate.it/
- **Google Maps:** https://maps.google.com/?cid=2767917954861193730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-folaga-gavirate.it.html

### 15. Corte dei Brut
- **id:** `5ca8fb8e-172f-4d3a-b487-e7e414aa4fbf`
- **source:** onboarding
- **slug:** `corte-dei-brut-gavirate`
- **città:** Gavirate
- **indirizzo:** Via al Lago, 21, 21026 Gavirate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dei-brut-gavirate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=918815761070877124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dei-brut-gavirate.it.html

### 16. Residence Le Arcate
- **id:** `db3642c5-a100-48a1-9047-87ecd99b5880`
- **source:** onboarding
- **slug:** `residence-le-arcate-gavirate`
- **città:** Gavirate
- **indirizzo:** Via Guglielmo Marconi, 17, 21026 Gavirate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-le-arcate-gavirate
- **sito:** https://www.residencelearcate.com/
- **Google Maps:** https://maps.google.com/?cid=15805133920350441669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-le-arcate-gavirate.it.html

### 17. Sunset Hotel
- **id:** `7ae8bd00-9895-4169-ad7e-bd374f0214b8`
- **source:** onboarding
- **slug:** `sunset-hotel-gavirate`
- **città:** Gavirate
- **indirizzo:** Via al Lido, 7, 21026 Gavirate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunset-hotel-gavirate
- **sito:** http://www.hotelsunset.it/
- **Google Maps:** https://maps.google.com/?cid=14155883009500764885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunset-hotel-gavirate.it.html

### 18. Hotel Ristorante Gusana
- **id:** `e8e7cb12-9176-41d0-aaec-88c662ba34cc`
- **source:** onboarding
- **slug:** `hotel-ristorante-gusana-gavoi`
- **città:** Gavoi
- **indirizzo:** Localita' Lago Di Gusana, 08020 Gavoi NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-gusana-gavoi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15025074933365400564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-gusana-gavoi.it.html

### 19. Hotel Sa Valasa
- **id:** `f84b0093-2d1b-4c9a-98c0-0427cf9594d9`
- **source:** onboarding
- **slug:** `hotel-sa-valasa-gavoi`
- **città:** Gavoi
- **indirizzo:** Località Lago di Gusana, 08020 Gavoi NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sa-valasa-gavoi
- **sito:** http://www.hotelsavalasa.com/
- **Google Maps:** https://maps.google.com/?cid=10861788914877458884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sa-valasa-gavoi.it.html

### 20. Hotel Taloro
- **id:** `62daf943-c67a-4012-84d9-b406a6ff837a`
- **source:** onboarding
- **slug:** `hotel-taloro-gavoi`
- **città:** Gavoi
- **indirizzo:** SS 128 Centrale Sarda, 08020 Gavoi NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-taloro-gavoi
- **sito:** http://www.hoteltaloro.com/
- **Google Maps:** https://maps.google.com/?cid=7595398915912467260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-taloro-gavoi.it.html

### 21. Villa Cagnola
- **id:** `1340c687-f3ab-4325-b6ee-04ee81b67a6f`
- **source:** onboarding
- **slug:** `villa-cagnola-gazzada-schianno`
- **città:** Gazzada Schianno
- **indirizzo:** Via Guido, Via Cagnola, 21, 21045 Gazzada Schianno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cagnola-gazzada-schianno
- **sito:** http://villacagnola.it/
- **Google Maps:** https://maps.google.com/?cid=10809433316211270624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cagnola-gazzada-schianno.it.html

### 22. Serenella S.A.S.
- **id:** `ecd7e063-b1fb-44f5-9f3e-885d7af7ccb4`
- **source:** onboarding
- **slug:** `serenella-s-a-s-gazzaniga`
- **città:** Gazzaniga
- **indirizzo:** Via C. Battisti, 129, 24025 Gazzaniga BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/serenella-s-a-s-gazzaniga
- **sito:** http://www.hotel-serenella.com/
- **Google Maps:** https://maps.google.com/?cid=15833554707075401409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/serenella-s-a-s-gazzaniga.it.html

### 23. Hotel Villa Tacchi
- **id:** `f65bc505-596c-4a6e-8256-af34d7c60d93`
- **source:** onboarding
- **slug:** `hotel-villa-tacchi-gazzo`
- **città:** Gazzo
- **indirizzo:** Via Dante, 30/a, 35010 Gazzo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-tacchi-gazzo
- **sito:** http://www.villa-tacchi.com/
- **Google Maps:** https://maps.google.com/?cid=12596282102336135279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-tacchi-gazzo.it.html

### 24. Sold Out Locazione Turistica
- **id:** `173b4d63-eb0f-43a4-a808-16d443dada71`
- **source:** onboarding
- **slug:** `sold-out-locazione-turistica-bergantino`
- **città:** Gazzo Veronese
- **indirizzo:** Via Cantarane, 19, 37060 Gazzo Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sold-out-locazione-turistica-bergantino
- **sito:** http://www.soldoutvr.it/
- **Google Maps:** https://maps.google.com/?cid=1635155375171535884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sold-out-locazione-turistica-bergantino.it.html

### 25. Agriturismo Croara Vecchia
- **id:** `6084d2f4-a10b-4713-ada3-338be76728dd`
- **source:** onboarding
- **slug:** `agriturismo-croara-vecchia-gazzola`
- **città:** Gazzola
- **indirizzo:** Località Croara Vecchia, 5, 29010 Gazzola PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-croara-vecchia-gazzola
- **sito:** http://www.croaravecchia.com/
- **Google Maps:** https://maps.google.com/?cid=16537731511202147964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-croara-vecchia-gazzola.it.html

### 26. B&B Oasi Val Luretta
- **id:** `4dd0086f-1570-48b7-b4db-f4f6d1f97082`
- **source:** onboarding
- **slug:** `b-b-oasi-val-luretta-gazzola`
- **città:** Gazzola
- **indirizzo:** Località Ca' del Verme, 29010 Gazzola PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oasi-val-luretta-gazzola
- **sito:** https://oasivalluretta.com/
- **Google Maps:** https://maps.google.com/?cid=3991879072742567927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oasi-val-luretta-gazzola.it.html

### 27. B&B La colonna Dorica
- **id:** `50a399a5-050b-423a-9391-db1f563a6449`
- **source:** onboarding
- **slug:** `b-b-la-colonna-dorica-gela`
- **città:** Gela
- **indirizzo:** Corso Vittorio Emanuele, 67, 93012 Gela CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-colonna-dorica-gela
- **sito:** https://beblacolonnadorica.it/
- **Google Maps:** https://maps.google.com/?cid=13576760404119355310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-colonna-dorica-gela.it.html

### 28. Hotel Sileno
- **id:** `38cc31c3-df04-4ea2-b12d-8e184bf313da`
- **source:** onboarding
- **slug:** `hotel-sileno-gela`
- **città:** Gela
- **indirizzo:** Largo Mancino Soldato, 93012 Gela CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sileno-gela
- **sito:** http://www.hotelsileno.com
- **Google Maps:** https://maps.google.com/?cid=3303393670551154959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sileno-gela.it.html

### 29. Hotel Sole Alberghi
- **id:** `434a78db-6f11-40bd-9987-82046ae1141a`
- **source:** onboarding
- **slug:** `hotel-sole-alberghi-gela`
- **città:** Gela
- **indirizzo:** Via Mare, 32, 93012 Gela CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sole-alberghi-gela
- **sito:** http://www.hotelsole.sicilia.it/
- **Google Maps:** https://maps.google.com/?cid=878159668483966361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sole-alberghi-gela.it.html

### 30. Lilium In
- **id:** `b1a29264-dc17-4463-96a5-f7616f6aad52`
- **source:** onboarding
- **slug:** `lilium-in-gela`
- **città:** Gela
- **indirizzo:** Via Sicani, 93012 Gela CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lilium-in-gela
- **sito:** https://recommendedbykarin.eu/lilium-in-italy
- **Google Maps:** https://maps.google.com/?cid=6378958529099279332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lilium-in-gela.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
