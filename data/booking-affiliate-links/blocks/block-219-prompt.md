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

## Batch 219 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Orientale
- **id:** `4bdc314d-7a5d-4c08-9a56-ccf7adf3ff68`
- **source:** onboarding
- **slug:** `hotel-orientale-brindisi`
- **città:** Brindisi
- **indirizzo:** Corso Giuseppe Garibaldi, 40, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orientale-brindisi
- **sito:** http://www.hotelorientale.it/
- **Google Maps:** https://maps.google.com/?cid=404901787021709134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orientale-brindisi.it.html

### 2. Hotel Torino
- **id:** `3e61ec32-ebfa-4b98-92aa-54e682cd3ff4`
- **source:** onboarding
- **slug:** `hotel-torino-brindisi`
- **città:** Brindisi
- **indirizzo:** Largo Pietro Palumbo, 6, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torino-brindisi
- **sito:** https://hoteltorinobrindisi.it/?page_id=2852
- **Google Maps:** https://maps.google.com/?cid=42712885343621055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torino-brindisi.it.html

### 3. ibis Styles Brindisi
- **id:** `443c9032-fd99-45df-946d-99927cf3d7f3`
- **source:** onboarding
- **slug:** `ibis-styles-brindisi-brindisi`
- **città:** Brindisi
- **indirizzo:** V.le Aldo Moro, 66, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ibis-styles-brindisi-brindisi
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=B2M2&merchantid=seo-maps-IT-B2M2&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=1171914652968946465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ibis-styles-brindisi-brindisi.it.html

### 4. La Casa di Eva
- **id:** `06c8e6eb-1ad6-446d-b474-7ca98268f26a`
- **source:** onboarding
- **slug:** `la-casa-di-eva-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Del Geranio, 10, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-eva-brindisi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6353859775822763735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-eva-brindisi.it.html

### 5. Ostello della Gioventù Brindisi
- **id:** `0c9e4c6b-8e04-4f6f-b7f3-102ac95635a9`
- **source:** onboarding
- **slug:** `ostello-della-gioventu-brindisi-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Nicola Brandi, 2, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-della-gioventu-brindisi-brindisi
- **sito:** https://ostellodellagioventubrindisi.it/
- **Google Maps:** https://maps.google.com/?cid=12139986606089899139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-della-gioventu-brindisi-brindisi.it.html

### 6. Palazzo Virgilio Hotel Brindisi
- **id:** `1b20c2f8-edd7-4158-ab13-5e31d2351aea`
- **source:** onboarding
- **slug:** `palazzo-virgilio-hotel-brindisi-brindisi`
- **città:** Brindisi
- **indirizzo:** Corso Umberto I, 149, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-virgilio-hotel-brindisi-brindisi
- **sito:** http://www.palazzovirgilio.it/
- **Google Maps:** https://maps.google.com/?cid=10522031583409118894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-virgilio-hotel-brindisi-brindisi.it.html

### 7. PDS Rooms
- **id:** `3fe4e57d-0a78-4d51-a03a-92c128faada4`
- **source:** onboarding
- **slug:** `pds-rooms-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Bastioni S. Giorgio, 18, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pds-rooms-brindisi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16037114519392147719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pds-rooms-brindisi.it.html

### 8. Basilicata Al Volo
- **id:** `3c19e7f7-2056-4ef4-87a8-65e8aa17b5a3`
- **source:** onboarding
- **slug:** `basilicata-al-volo-brindisi-montagna`
- **città:** Brindisi Montagna
- **indirizzo:** L.go San Giacomo, 1, 85010 Brindisi Montagna PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/basilicata-al-volo-brindisi-montagna
- **sito:** http://www.basilicatalvolo.it/
- **Google Maps:** https://maps.google.com/?cid=5587746934993581436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/basilicata-al-volo-brindisi-montagna.it.html

### 9. Masseria Straziuso La Vaccariccia
- **id:** `b428864d-f5a7-4271-8734-660de34a710b`
- **source:** onboarding
- **slug:** `masseria-straziuso-la-vaccariccia-brindisi-montagna`
- **città:** Brindisi Montagna
- **indirizzo:** SP38, 85010 Contrada Valle della Lamia, PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-straziuso-la-vaccariccia-brindisi-montagna
- **sito:** http://www.masseriastraziuso.it/
- **Google Maps:** https://maps.google.com/?cid=8738347425525639840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-straziuso-la-vaccariccia-brindisi-montagna.it.html

### 10. Locanda del Brinsc
- **id:** `a6607d40-f476-413d-a456-da8444d245c4`
- **source:** onboarding
- **slug:** `locanda-del-brinsc-brinzio`
- **città:** Brinzio
- **indirizzo:** Via Guglielmo Marconi, 5, 21030 Brinzio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-brinsc-brinzio
- **sito:** http://www.locandadelbrinsc.com/
- **Google Maps:** https://maps.google.com/?cid=7991629620100052102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-brinsc-brinzio.it.html

### 11. Agriturismo Cascina Del Castello
- **id:** `2af11715-d0cc-4d41-a998-eda171073d11`
- **source:** onboarding
- **slug:** `agriturismo-cascina-del-castello-briona`
- **città:** Briona
- **indirizzo:** Via alla Rocca, 4, 28072 Briona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-del-castello-briona
- **sito:** https://www.cascinadelcastello.it/
- **Google Maps:** https://maps.google.com/?cid=15613068154784807279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-del-castello-briona.it.html

### 12. Hotel Araba Fenice
- **id:** `30dd8d18-3e06-4cfa-ae6a-aadb37091011`
- **source:** onboarding
- **slug:** `hotel-araba-fenice-brione`
- **città:** Brione
- **indirizzo:** Via Caproni, 246, 25049 Pilzone BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-araba-fenice-brione
- **sito:** http://www.arabafenicehotel.it/
- **Google Maps:** https://maps.google.com/?cid=2319273221345731612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-araba-fenice-brione.it.html

### 13. Al Vecchio Lavatoio
- **id:** `f7d28030-2462-404e-b068-9a8ac6ee6bc6`
- **source:** onboarding
- **slug:** `al-vecchio-lavatoio-briosco`
- **città:** Briosco
- **indirizzo:** Via Como, 27, 23886 Nava LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-vecchio-lavatoio-briosco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5220754616241078806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-vecchio-lavatoio-briosco.it.html

### 14. B&B Brianza Overview CIN IT108011C1WTGGTO9M
- **id:** `d4cd3532-6ee5-4831-abee-81eee5e0785f`
- **source:** onboarding
- **slug:** `b-b-brianza-overview-cin-it108011c1wtggto9m-briosco`
- **città:** Briosco
- **indirizzo:** Via E. Fermi, 31 A, 20836 Briosco MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-brianza-overview-cin-it108011c1wtggto9m-briosco
- **sito:** http://www.brianzaoverview.it/
- **Google Maps:** https://maps.google.com/?cid=5879322661607148914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-brianza-overview-cin-it108011c1wtggto9m-briosco.it.html

### 15. Albergo La Meridiana
- **id:** `38d3c857-6bd2-4a64-8403-6887eff501ad`
- **source:** onboarding
- **slug:** `albergo-la-meridiana-brisighella`
- **città:** Brisighella
- **indirizzo:** Viale delle Terme, 19, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-meridiana-brisighella
- **sito:** https://lameridianahotel.it/
- **Google Maps:** https://maps.google.com/?cid=5844607123093661530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-meridiana-brisighella.it.html

### 16. Albergo Ristorante La Rocca
- **id:** `ca87a255-932d-4cb2-9411-55ac4c92a853`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-rocca-brisighella`
- **città:** Brisighella
- **indirizzo:** Via delle Volte, 10, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-rocca-brisighella
- **sito:** http://www.albergo-larocca.it/
- **Google Maps:** https://maps.google.com/?cid=2960064615237267930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-rocca-brisighella.it.html

### 17. B&B Casetta Folli
- **id:** `284516e3-589c-45eb-832a-c6eca3168de7`
- **source:** onboarding
- **slug:** `b-b-casetta-folli-casola-valsenio`
- **città:** Brisighella
- **indirizzo:** Via Fra Angelo Pianori, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casetta-folli-casola-valsenio
- **sito:** http://www.casettafolli.it/
- **Google Maps:** https://maps.google.com/?cid=7454686682901879490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casetta-folli-casola-valsenio.it.html

### 18. B&B Portico di Paola
- **id:** `661ecd5e-02fc-4009-8d50-7571458d07ca`
- **source:** onboarding
- **slug:** `b-b-portico-di-paola-brisighella`
- **città:** Brisighella
- **indirizzo:** Via Zolle, 27, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-portico-di-paola-brisighella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15862967758579527376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-portico-di-paola-brisighella.it.html

### 19. Baccagnano
- **id:** `32499f62-15e0-4450-8f9a-2007cb8e3713`
- **source:** onboarding
- **slug:** `baccagnano-brisighella`
- **città:** Brisighella
- **indirizzo:** Via Baccagnano, 24, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baccagnano-brisighella
- **sito:** http://www.baccagnano.it/
- **Google Maps:** https://maps.google.com/?cid=8103369397925661183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baccagnano-brisighella.it.html

### 20. Bed&Wine
- **id:** `66a92d11-8649-45b0-81dd-43abae6056c2`
- **source:** onboarding
- **slug:** `bed-wine-brisighella`
- **città:** Brisighella
- **indirizzo:** Via XXIV Maggio, 18, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-wine-brisighella
- **sito:** http://www.bedwine.com/
- **Google Maps:** https://maps.google.com/?cid=811023704518620329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-wine-brisighella.it.html

### 21. Borgo Rossi - Agriturismo Relais
- **id:** `542d74a0-f486-403f-aee8-8c8430ab4d6e`
- **source:** onboarding
- **slug:** `borgo-rossi-agriturismo-relais-brisighella`
- **città:** Brisighella
- **indirizzo:** Via Purocielo, 3, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-rossi-agriturismo-relais-brisighella
- **sito:** http://www.borgorossi.it/
- **Google Maps:** https://maps.google.com/?cid=5846955502096792195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-rossi-agriturismo-relais-brisighella.it.html

### 22. Brisighella GreenWellness
- **id:** `174c21ee-3dd8-4010-9023-906b51aa6d62`
- **source:** onboarding
- **slug:** `brisighella-greenwellness-brisighella`
- **città:** Brisighella
- **indirizzo:** Via Corte, 86, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brisighella-greenwellness-brisighella
- **sito:** http://www.brisighellagreenwellness.com/
- **Google Maps:** https://maps.google.com/?cid=9388126379144803047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brisighella-greenwellness-brisighella.it.html

### 23. Casa Maghinardo
- **id:** `c7b6446d-bd13-46ad-9530-167a9f9c011f`
- **source:** onboarding
- **slug:** `casa-maghinardo-brisighella`
- **città:** Brisighella
- **indirizzo:** Via Porta Fiorentina, 15, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-maghinardo-brisighella
- **sito:** https://casamaghinardo.it/
- **Google Maps:** https://maps.google.com/?cid=12400779195369511721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-maghinardo-brisighella.it.html

### 24. Contea Di Val D'Amone
- **id:** `159a6c7c-eee0-4adb-a7e9-205fdc044290`
- **source:** onboarding
- **slug:** `contea-di-val-d-amone-brisighella`
- **città:** Brisighella
- **indirizzo:** Via Molino del Rosso, 18, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/contea-di-val-d-amone-brisighella
- **sito:** http://www.contea-agriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=18330159387847621547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/contea-di-val-d-amone-brisighella.it.html

### 25. Hotel Albergo Locanda la Cavallina ***
- **id:** `d7caeef6-b96b-4429-beb3-a7eab5291df9`
- **source:** onboarding
- **slug:** `hotel-albergo-locanda-la-cavallina-brisighella`
- **città:** Brisighella
- **indirizzo:** Via Moreda, 6, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-locanda-la-cavallina-brisighella
- **sito:** http://www.locandalacavallina.it/locanda/it/listino-prezzi
- **Google Maps:** https://maps.google.com/?cid=6197315488477747184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-locanda-la-cavallina-brisighella.it.html

### 26. Modus Aquae
- **id:** `e1ae3172-2307-4070-96fc-881bfd9f0250`
- **source:** onboarding
- **slug:** `modus-aquae-brisighella`
- **città:** Brisighella
- **indirizzo:** Via Bacello, 29, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/modus-aquae-brisighella
- **sito:** http://www.modus-vivendi.it/
- **Google Maps:** https://maps.google.com/?cid=9568890625874212656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/modus-aquae-brisighella.it.html

### 27. Modus Vivendi Hotel & Spa
- **id:** `f7007ff1-eac9-4662-b13a-9621ff79d2fd`
- **source:** onboarding
- **slug:** `modus-vivendi-hotel-spa-brisighella`
- **città:** Brisighella
- **indirizzo:** Via Roma, 5D, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/modus-vivendi-hotel-spa-brisighella
- **sito:** http://www.modus-vivendi.it/
- **Google Maps:** https://maps.google.com/?cid=2277985583812835934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/modus-vivendi-hotel-spa-brisighella.it.html

### 28. Relais Varnello
- **id:** `cc8bd412-1793-4cd6-b80e-8691863802a8`
- **source:** onboarding
- **slug:** `relais-varnello-brisighella`
- **città:** Brisighella
- **indirizzo:** Via Rontana, 34, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-varnello-brisighella
- **sito:** http://www.varnello.it/
- **Google Maps:** https://maps.google.com/?cid=10230830405975437563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-varnello-brisighella.it.html

### 29. Villa Liverzano - Boutique Eco-Agriturismo
- **id:** `9d2e45c6-5495-44e8-a10e-0bb43668b2bf`
- **source:** onboarding
- **slug:** `villa-liverzano-boutique-eco-agriturismo-brisighella`
- **città:** Brisighella
- **indirizzo:** V. Chiesa di Rontana, 10, 48013 Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-liverzano-boutique-eco-agriturismo-brisighella
- **sito:** http://www.liverzano.it/
- **Google Maps:** https://maps.google.com/?cid=12973643463396521460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-liverzano-boutique-eco-agriturismo-brisighella.it.html

### 30. Albergo La Perla
- **id:** `d43b40c6-4654-47d0-b46c-0e74ffb41684`
- **source:** onboarding
- **slug:** `albergo-la-perla-brissago-valtravaglia`
- **città:** Brissago-Valtravaglia
- **indirizzo:** Via Passo Piazza, 6, 28826 Trarego VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-perla-brissago-valtravaglia
- **sito:** https://www.laperlatrarego.it/
- **Google Maps:** https://maps.google.com/?cid=12731103028593776788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-perla-brissago-valtravaglia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
