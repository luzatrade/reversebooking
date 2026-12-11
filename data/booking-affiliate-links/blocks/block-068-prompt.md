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

## Batch 068 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Antica Dimora del Pellegrino
- **id:** `3ae09513-a2e9-4809-85b4-1992252c7a67`
- **source:** onboarding
- **slug:** `antica-dimora-del-pellegrino-anghiari`
- **città:** Anghiari
- **indirizzo:** 14, Loc. Bagnolo del, Anghiari, 52031 Ponte Alla Piera AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-del-pellegrino-anghiari
- **sito:** http://www.anticadimoradelpellegrino.com/
- **Google Maps:** https://maps.google.com/?cid=1634320971938748949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-del-pellegrino-anghiari.it.html

### 2. B&B Vigna del Poggio
- **id:** `5215adf5-5618-4e7c-9c60-ed118fc1ab00`
- **source:** onboarding
- **slug:** `b-b-vigna-del-poggio-anghiari`
- **città:** Anghiari
- **indirizzo:** Via Fausto Vagnetti, 4, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vigna-del-poggio-anghiari
- **sito:** http://www.vignadelpoggio.it/
- **Google Maps:** https://maps.google.com/?cid=3774359572878100810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vigna-del-poggio-anghiari.it.html

### 3. Bed & Breakfast Locanda del Viandante
- **id:** `d163a390-a415-41fb-b506-29b6b862818f`
- **source:** onboarding
- **slug:** `bed-breakfast-locanda-del-viandante-anghiari`
- **città:** Anghiari
- **indirizzo:** Località Cerreto, 11, 52031 Ponte Alla Piera AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-locanda-del-viandante-anghiari
- **sito:** http://www.locandadelviandante.com/
- **Google Maps:** https://maps.google.com/?cid=5724830528739356620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-locanda-del-viandante-anghiari.it.html

### 4. Casa Donella B&B
- **id:** `cd078346-f2a0-440f-83b0-054b2d50795e`
- **source:** onboarding
- **slug:** `casa-donella-b-b-anghiari`
- **città:** Anghiari
- **indirizzo:** Via di S. Marino, 2, 52037 Gricignano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-donella-b-b-anghiari
- **sito:** https://www.casadonella.it/
- **Google Maps:** https://maps.google.com/?cid=4556638583118910307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-donella-b-b-anghiari.it.html

### 5. Casa vacanze Il Nido sulla Ruga
- **id:** `2b5c650b-7ed9-4f9e-9387-8218a13f77ef`
- **source:** onboarding
- **slug:** `casa-vacanze-il-nido-sulla-ruga-anghiari`
- **città:** Anghiari
- **indirizzo:** Corso Giacomo Matteotti, 31, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-il-nido-sulla-ruga-anghiari
- **sito:** https://ilnidosullaruga.it/
- **Google Maps:** https://maps.google.com/?cid=3394982893500639100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-il-nido-sulla-ruga-anghiari.it.html

### 6. Il Cardo Resort
- **id:** `afa2a20b-fb2a-42ba-abba-b38e532d8ed5`
- **source:** onboarding
- **slug:** `il-cardo-resort-anghiari`
- **città:** Anghiari
- **indirizzo:** Loc. San Lorenzo, 108, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cardo-resort-anghiari
- **sito:** https://www.ilcardotoscana.it/
- **Google Maps:** https://maps.google.com/?cid=3856664872813884153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cardo-resort-anghiari.it.html

### 7. Il cielo di Anghiari
- **id:** `d44c8351-3a69-4ce8-b7f1-c4a09bba856e`
- **source:** onboarding
- **slug:** `il-cielo-di-anghiari-anghiari`
- **città:** Anghiari
- **indirizzo:** Corso Giacomo Matteotti, 30, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cielo-di-anghiari-anghiari
- **sito:** https://www.ilcielodianghiari.com/
- **Google Maps:** https://maps.google.com/?cid=14973040985133414807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cielo-di-anghiari-anghiari.it.html

### 8. Il Giardino Nascosto Affittacamere
- **id:** `a7bf8a6a-f97a-494d-90db-8c7124126bab`
- **source:** onboarding
- **slug:** `il-giardino-nascosto-affittacamere-anghiari`
- **città:** Anghiari
- **indirizzo:** Via delle Mura di Sopra, 60, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-nascosto-affittacamere-anghiari
- **sito:** http://www.ilgiardinonascosto.com/
- **Google Maps:** https://maps.google.com/?cid=5709739185595737186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-nascosto-affittacamere-anghiari.it.html

### 9. La casa degli esposti
- **id:** `50d45899-14e7-4714-bbe9-1aa6c4d7d5c4`
- **source:** onboarding
- **slug:** `la-casa-degli-esposti-anghiari`
- **città:** Anghiari
- **indirizzo:** Via Taglieschi, 7, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-degli-esposti-anghiari
- **sito:** https://www.ilcielodianghiari.com/
- **Google Maps:** https://maps.google.com/?cid=369162164769135745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-degli-esposti-anghiari.it.html

### 10. Nero Gioconda Affittacamere
- **id:** `19714a78-e696-4b4c-9ce7-ae693fac1ea1`
- **source:** onboarding
- **slug:** `nero-gioconda-affittacamere-anghiari`
- **città:** Anghiari
- **indirizzo:** Via del Castello Antico, 14, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nero-gioconda-affittacamere-anghiari
- **sito:** http://www.nerogioconda.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=18259237596804288199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nero-gioconda-affittacamere-anghiari.it.html

### 11. La Campagnola 1926 Ristorante Hotel
- **id:** `81770d05-9107-412a-801c-96cfaeead173`
- **source:** onboarding
- **slug:** `la-campagnola-1926-ristorante-hotel-angiari`
- **città:** Angiari
- **indirizzo:** A. Manzoni 28 37059, 37059 Campagnola VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-campagnola-1926-ristorante-hotel-angiari
- **sito:** http://www.lacampagnola1926.com/
- **Google Maps:** https://maps.google.com/?cid=8795201748959912980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-campagnola-1926-ristorante-hotel-angiari.it.html

### 12. Soave Country House
- **id:** `d7a08928-4903-4b8d-9d22-2217f7fd11e3`
- **source:** onboarding
- **slug:** `soave-country-house-angiari`
- **città:** Angiari
- **indirizzo:** Via Dr. Guglielmo, Via Dr. G. Soave, 15, 37050 Angiari VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soave-country-house-angiari
- **sito:** https://it.soavecountryhouse.com/
- **Google Maps:** https://maps.google.com/?cid=7535027559042148411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soave-country-house-angiari.it.html

### 13. Agriturismo Il Moro
- **id:** `21a18ae9-6038-4aa5-bb8d-3965cf8a52d0`
- **source:** onboarding
- **slug:** `agriturismo-il-moro-angolo-terme`
- **città:** Angolo Terme
- **indirizzo:** Località Sorline, 25040 Angolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-moro-angolo-terme
- **sito:** https://www.ilmoroagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=9601031838510792641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-moro-angolo-terme.it.html

### 14. Agriturismo Scraleca
- **id:** `98792044-1664-41cc-b5ab-c2716fb6a23b`
- **source:** onboarding
- **slug:** `agriturismo-scraleca-angolo-terme`
- **città:** Angolo Terme
- **indirizzo:** Località, Via Rodino, 25040 Angolo Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-scraleca-angolo-terme
- **sito:** https://www.scraleca.it/
- **Google Maps:** https://maps.google.com/?cid=16024261708773800922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-scraleca-angolo-terme.it.html

### 15. Agriturismo Serec | Ristorante e B&B
- **id:** `e97bbc50-ed6a-45fc-b819-399c45f7f099`
- **source:** onboarding
- **slug:** `agriturismo-serec-ristorante-e-b-b-angolo-terme`
- **città:** Angolo Terme
- **indirizzo:** Via Serec, 25040 Angolo Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-serec-ristorante-e-b-b-angolo-terme
- **sito:** https://www.agriturismoserec.it/
- **Google Maps:** https://maps.google.com/?cid=8668603903046491308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-serec-ristorante-e-b-b-angolo-terme.it.html

### 16. Albergo Sole
- **id:** `c3090131-640a-4f22-98e4-fe1629960314`
- **source:** onboarding
- **slug:** `albergo-sole-angolo-terme`
- **città:** Angolo Terme
- **indirizzo:** Via Silvio Pellico, 10, 24020 Bratto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sole-angolo-terme
- **sito:** http://www.hotelsole-bratto.it/
- **Google Maps:** https://maps.google.com/?cid=14743773377305131325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sole-angolo-terme.it.html

### 17. Hotel PIzzeria Dovina
- **id:** `5c51eb8f-5f43-48c0-9dc6-bd6e0b80aed8`
- **source:** onboarding
- **slug:** `hotel-pizzeria-dovina-angolo-terme`
- **città:** Angolo Terme
- **indirizzo:** Via Regina Elena, 6, 25040 Angolo Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pizzeria-dovina-angolo-terme
- **sito:** https://www.hoteldovina.com/
- **Google Maps:** https://maps.google.com/?cid=961558235934212918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pizzeria-dovina-angolo-terme.it.html

### 18. Hotel San Marco BB Boario Terme
- **id:** `efff3e63-23ee-41b9-b2e4-889ea7015158`
- **source:** onboarding
- **slug:** `hotel-san-marco-bb-boario-terme-angolo-terme`
- **città:** Angolo Terme
- **indirizzo:** Via Don Guido Turla, 4, 25041 Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-marco-bb-boario-terme-angolo-terme
- **sito:** http://www.hotelsanmarcoboario.it/
- **Google Maps:** https://maps.google.com/?cid=16101440741103783521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-marco-bb-boario-terme-angolo-terme.it.html

### 19. Ostello Angolo Verde
- **id:** `282af70b-3585-442b-82b1-62f2ecd95cba`
- **source:** onboarding
- **slug:** `ostello-angolo-verde-angolo-terme`
- **città:** Angolo Terme
- **indirizzo:** Via Bregno, 1, 25040 Angolo Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-angolo-verde-angolo-terme
- **sito:** https://www.ostelloangoloverde.it/contatti/
- **Google Maps:** https://maps.google.com/?cid=7219548536112572966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-angolo-verde-angolo-terme.it.html

### 20. B&B Rispoli
- **id:** `c579b937-7dc3-4b2f-9009-e8ebe850c756`
- **source:** onboarding
- **slug:** `b-b-rispoli-angri`
- **città:** Angri
- **indirizzo:** Via Satriano, 12, 84012 Angri SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rispoli-angri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15988680681748014502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rispoli-angri.it.html

### 21. Casa Marino Angri
- **id:** `61e48041-28a5-4cc6-a14e-66055f753209`
- **source:** onboarding
- **slug:** `casa-marino-angri-angri`
- **città:** Angri
- **indirizzo:** Via Don Minzoni, 15, 84012 Angri SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-marino-angri-angri
- **sito:** https://www.casamarinoangri.com/
- **Google Maps:** https://maps.google.com/?cid=15133045766064014597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-marino-angri-angri.it.html

### 22. Hotel Due Pini Conte S.R.L.
- **id:** `e7f699f8-1459-4da1-855b-047e92789563`
- **source:** onboarding
- **slug:** `hotel-due-pini-conte-s-r-l-angri`
- **città:** Angri
- **indirizzo:** Via del Monte, 40, 84012 Angri SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-due-pini-conte-s-r-l-angri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17486903837020534562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-due-pini-conte-s-r-l-angri.it.html

### 23. Hotel Scalinatella
- **id:** `15d739d1-56b1-4b7f-bba3-a65631c0104c`
- **source:** onboarding
- **slug:** `hotel-scalinatella-angri`
- **città:** Angri
- **indirizzo:** Via di Mezzo Ovest, 14, 84012 Angri SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-scalinatella-angri
- **sito:** http://www.hotelscalinatella.com/
- **Google Maps:** https://maps.google.com/?cid=2618766456283993932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-scalinatella-angri.it.html

### 24. La Perla Luxury Rooms B&B
- **id:** `5104de48-9b61-4162-9fdb-838b62f8731a`
- **source:** onboarding
- **slug:** `la-perla-luxury-rooms-b-b-angri`
- **città:** Angri
- **indirizzo:** Traversa Cinque, 183, 84012 Angri SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-perla-luxury-rooms-b-b-angri
- **sito:** https://surilovestotravel.com/la-berla-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=15092569036533868035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-perla-luxury-rooms-b-b-angri.it.html

### 25. My Dream house Angri
- **id:** `a8b92c7d-8b2c-4d60-8a48-a555c9a26e06`
- **source:** onboarding
- **slug:** `my-dream-house-angri-angri`
- **città:** Angri
- **indirizzo:** Via Nazionale, 40, 84012 Angri SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/my-dream-house-angri-angri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12426479312488003804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/my-dream-house-angri-angri.it.html

### 26. Palazzo Della Mura Hotel
- **id:** `314dd06c-041c-43de-82fe-f764a3697ade`
- **source:** onboarding
- **slug:** `palazzo-della-mura-hotel-angri`
- **città:** Angri
- **indirizzo:** Via Brigadiere d'Anna, 33, 84012 Angri SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-della-mura-hotel-angri
- **sito:** http://www.palazzodellamura.it/
- **Google Maps:** https://maps.google.com/?cid=8134924044929265117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-della-mura-hotel-angri.it.html

### 27. Residenza Carlucci
- **id:** `e2f00e9e-6e74-4fd0-8e87-ef2e3a063366`
- **source:** onboarding
- **slug:** `residenza-carlucci-angri`
- **città:** Angri
- **indirizzo:** Via Badia, 101, 84012 Angri SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-carlucci-angri
- **sito:** http://angri.com.es/
- **Google Maps:** https://maps.google.com/?cid=10162359297401007196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-carlucci-angri.it.html

### 28. Villa Ante b&b
- **id:** `eccfb0d4-131a-4203-bc0a-5369caa3691a`
- **source:** onboarding
- **slug:** `villa-ante-b-b-angri`
- **città:** Angri
- **indirizzo:** Via Campia, 52, 84012 Angri SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ante-b-b-angri
- **sito:** https://www.villaante.com/
- **Google Maps:** https://maps.google.com/?cid=4151068297016784403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ante-b-b-angri.it.html

### 29. Dimora San Secondo
- **id:** `8db47aa9-dcb2-47d7-8902-fbe0b65cee38`
- **source:** onboarding
- **slug:** `dimora-san-secondo-angrogna`
- **città:** Angrogna
- **indirizzo:** Via Roma, 1, 10060 San Secondo di Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-san-secondo-angrogna
- **sito:** http://www.dimorasansecondo.it/
- **Google Maps:** https://maps.google.com/?cid=4230478167911007886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-san-secondo-angrogna.it.html

### 30. GUEST HOUSE Elisabeth
- **id:** `973bf22e-8bfd-4e0b-b9ac-9a07d350c649`
- **source:** onboarding
- **slug:** `guest-house-elisabeth-angrogna`
- **città:** Angrogna
- **indirizzo:** Via Pinerolo, 71, 10060 Miradolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-elisabeth-angrogna
- **sito:** https://charlottestravelexperience.eu/guest-house-elisabeth-italy
- **Google Maps:** https://maps.google.com/?cid=15744202845724662711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-elisabeth-angrogna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
