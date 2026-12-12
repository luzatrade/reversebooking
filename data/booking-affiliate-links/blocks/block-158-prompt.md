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

## Batch 158 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Rustico Lago di Como
- **id:** `9b964e0e-a8aa-4224-ad54-9b05ab1ae48c`
- **source:** onboarding
- **slug:** `rustico-lago-di-como-bene-lario`
- **città:** Bene Lario
- **indirizzo:** Via Colombera, 19, 22010 Barna CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rustico-lago-di-como-bene-lario
- **sito:** http://www.rusticolagodicomo.eu/
- **Google Maps:** https://maps.google.com/?cid=18301703958595208751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rustico-lago-di-como-bene-lario.it.html

### 2. B&b Bene&breakfast
- **id:** `72eb679d-a622-4e83-9d93-527ca220b896`
- **source:** onboarding
- **slug:** `b-b-bene-breakfast-bene-vagienna`
- **città:** Bene Vagienna
- **indirizzo:** Via Carrù, 35/37, 12041 Bene Vagienna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bene-breakfast-bene-vagienna
- **sito:** https://benebreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=3716330567920088102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bene-breakfast-bene-vagienna.it.html

### 3. B&B Ca' Rino
- **id:** `4963deff-8b56-46ef-b305-aeab12f6a2c0`
- **source:** onboarding
- **slug:** `b-b-ca-rino-bene-vagienna`
- **città:** Bene Vagienna
- **indirizzo:** Frazione Santo Stefano, 24, 12041 Bene Vagienna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-rino-bene-vagienna
- **sito:** https://carinobnb.com/
- **Google Maps:** https://maps.google.com/?cid=15213075781251338326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-rino-bene-vagienna.it.html

### 4. B&B Casa della Sofora
- **id:** `f2d36fe9-410f-4312-b1ab-6f3ad27ba2fb`
- **source:** onboarding
- **slug:** `b-b-casa-della-sofora-bene-vagienna`
- **città:** Bene Vagienna
- **indirizzo:** Via Constanzo Gazzera, 5, 12041 Bene Vagienna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-della-sofora-bene-vagienna
- **sito:** https://bestit.cyou/casa-della-sofora-bbwejl
- **Google Maps:** https://maps.google.com/?cid=11428754132139134199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-della-sofora-bene-vagienna.it.html

### 5. B&B Il Forno Dal 1922
- **id:** `0d17f60f-d73d-417e-9774-6aa297f0d0ea`
- **source:** onboarding
- **slug:** `b-b-il-forno-dal-1922-bene-vagienna`
- **città:** Bene Vagienna
- **indirizzo:** Via del Forno, 74, 12041 Bene Vagienna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-forno-dal-1922-bene-vagienna
- **sito:** https://beb.it/ilfornodal1922
- **Google Maps:** https://maps.google.com/?cid=7805742976657322150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-forno-dal-1922-bene-vagienna.it.html

### 6. Bed and Breakfast Selisa
- **id:** `67c67a51-a8ff-4ecf-bdd2-f7ac3ca40eb6`
- **source:** onboarding
- **slug:** `bed-and-breakfast-selisa-bene-vagienna`
- **città:** Bene Vagienna
- **indirizzo:** SP206, 4, 12041 Bene Vagienna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-selisa-bene-vagienna
- **sito:** https://www.booking.com/hotel/it/b-amp-b-selisa-bene-vagienna.it.html?label=gen173nr-1DCAsocUIcYi1hbXAtYi1zZWxpc2EtYmVuZS12YWdpZW5uYUgUWARocYgBAZgBFMIBA2FibsgBDNgBA-gBAfgBA5ICAXmoAgQ;sid=4e5c0cf7b72d50854368b1d96dae456c;dist=0&group_adults=2&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=3276297749364177821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-selisa-bene-vagienna.it.html

### 7. Bene Vagienna Holiday House
- **id:** `c0c418c5-ef77-4836-a1e5-8961da4c146a`
- **source:** onboarding
- **slug:** `bene-vagienna-holiday-house-bene-vagienna`
- **città:** Bene Vagienna
- **indirizzo:** Piazza Martiri, 9, 12041 Bene Vagienna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bene-vagienna-holiday-house-bene-vagienna
- **sito:** https://recommendedbyjiri.eu/bene-vagienna-holiday-house-italy
- **Google Maps:** https://maps.google.com/?cid=12202393220858169759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bene-vagienna-holiday-house-bene-vagienna.it.html

### 8. La Vigna Del Maestro
- **id:** `078d4168-92de-45e4-8e6e-a78ccf357f05`
- **source:** onboarding
- **slug:** `la-vigna-del-maestro-bene-vagienna`
- **città:** Bene Vagienna
- **indirizzo:** Frazione Santo Stefano, 55, 12041 Bene Vagienna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vigna-del-maestro-bene-vagienna
- **sito:** http://www.lavignadelmaestro.com/
- **Google Maps:** https://maps.google.com/?cid=879930095779689738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vigna-del-maestro-bene-vagienna.it.html

### 9. Villa Amai
- **id:** `e66086c4-b05d-4253-ac6e-bb7e12aaa706`
- **source:** onboarding
- **slug:** `villa-amai-bene-vagienna`
- **città:** Bene Vagienna
- **indirizzo:** SP159, 12041 Bene Vagienna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-amai-bene-vagienna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3090031598095777225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-amai-bene-vagienna.it.html

### 10. Hotel S'Astore
- **id:** `091903db-49f0-4110-a4b3-f3bd4a8def08`
- **source:** onboarding
- **slug:** `hotel-s-astore-benetutti`
- **città:** Benetutti
- **indirizzo:** Via Giorgio la Pira, 9, 07010 Benetutti SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-s-astore-benetutti
- **sito:** http://www.sastore.it/
- **Google Maps:** https://maps.google.com/?cid=6683863882796301045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-s-astore-benetutti.it.html

### 11. Nicolhaus
- **id:** `667ddab8-9c13-4cc4-9788-e9f879320cce`
- **source:** onboarding
- **slug:** `nicolhaus-benetutti`
- **città:** Benetutti
- **indirizzo:** C/so bar Mario, Corso Cocco Ortu, 07010 Benetutti SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nicolhaus-benetutti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14521635937260680576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nicolhaus-benetutti.it.html

### 12. Paghe Eco Luxury Experience
- **id:** `be1b1db3-c94f-45ad-89d4-db1ac9e0e8d0`
- **source:** onboarding
- **slug:** `paghe-eco-luxury-experience-benetutti`
- **città:** Benetutti
- **indirizzo:** Strada Statale 389 di Buddusò e del Correboi, 07020 Buddusò OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paghe-eco-luxury-experience-benetutti
- **sito:** https://www.pagheexperience.it/
- **Google Maps:** https://maps.google.com/?cid=12993616176620001383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paghe-eco-luxury-experience-benetutti.it.html

### 13. Terme Aurora
- **id:** `5fa87914-3f3e-4731-9bb0-cd315e1b998e`
- **source:** onboarding
- **slug:** `terme-aurora-benetutti`
- **città:** Benetutti
- **indirizzo:** Località San Saturnino, 07010 Benetutti SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terme-aurora-benetutti
- **sito:** https://www.termeaurora.it/
- **Google Maps:** https://maps.google.com/?cid=3472542983566305842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terme-aurora-benetutti.it.html

### 14. Moncrivel Rooms & Relax
- **id:** `0cea0227-9b41-44a4-a345-4cfa28c5c0e4`
- **source:** onboarding
- **slug:** `moncrivel-rooms-relax-benevello`
- **città:** Benevello
- **indirizzo:** Via Palazzo Vecchio, 2, 12050 Benevello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/moncrivel-rooms-relax-benevello
- **sito:** http://www.moncrivelrooms.it/
- **Google Maps:** https://maps.google.com/?cid=8200392424563965787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/moncrivel-rooms-relax-benevello.it.html

### 15. Relais Villa d'Amelia
- **id:** `8ce6f896-75b0-4bdc-9796-a2b6effb8f7c`
- **source:** onboarding
- **slug:** `relais-villa-d-amelia-benevello`
- **città:** Benevello
- **indirizzo:** Località Manera, 1, 12050 Benevello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-villa-d-amelia-benevello
- **sito:** http://www.villadamelia.com/
- **Google Maps:** https://maps.google.com/?cid=17942582484557205818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-villa-d-amelia-benevello.it.html

### 16. Agriturismo Alta Collina
- **id:** `c5a8c2d9-75d8-4986-b5c3-b0251375ead4`
- **source:** onboarding
- **slug:** `agriturismo-alta-collina-benevento`
- **città:** Benevento
- **indirizzo:** Contrada Lammia, 5, Via Lammia, 5, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alta-collina-benevento
- **sito:** http://www.agriturismoaltacollina.it/
- **Google Maps:** https://maps.google.com/?cid=14061492011718066871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alta-collina-benevento.it.html

### 17. ALBERGO DELLA CORTE LUBAN S.R.L.
- **id:** `988943c7-c87b-4548-a85f-971498743f4b`
- **source:** onboarding
- **slug:** `albergo-della-corte-luban-s-r-l-benevento`
- **città:** Benevento
- **indirizzo:** Piazza Piano di Corte, 11, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-della-corte-luban-s-r-l-benevento
- **sito:** https://www.albergodellacorte.com/
- **Google Maps:** https://maps.google.com/?cid=3121631083164903550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-della-corte-luban-s-r-l-benevento.it.html

### 18. Antum Hotel
- **id:** `170cac87-121c-4a5e-8011-e6e665ed0bc0`
- **source:** onboarding
- **slug:** `antum-hotel-benevento`
- **città:** Benevento
- **indirizzo:** Viale Principe di Napoli, 137, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antum-hotel-benevento
- **sito:** https://www.antumhotel.it/
- **Google Maps:** https://maps.google.com/?cid=5075304737049447261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antum-hotel-benevento.it.html

### 19. B&B Benevento
- **id:** `94c4d5a6-7c1d-4c43-9781-10c363969991`
- **source:** onboarding
- **slug:** `b-b-benevento-benevento`
- **città:** Benevento
- **indirizzo:** Via Ferdinando Bozza, 22, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-benevento-benevento
- **sito:** https://www.allogi-campania.it/bb-benevento/
- **Google Maps:** https://maps.google.com/?cid=12278848483951654711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-benevento-benevento.it.html

### 20. B&B Dietro l'Angolo
- **id:** `6ff8c1c0-a65b-4461-ad64-820feeec65e3`
- **source:** onboarding
- **slug:** `b-b-dietro-l-angolo-benevento`
- **città:** Benevento
- **indirizzo:** Via Tommaso Bucciano, 43, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dietro-l-angolo-benevento
- **sito:** http://www.bbdietrolangolo.it/website/
- **Google Maps:** https://maps.google.com/?cid=5542719009351668394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dietro-l-angolo-benevento.it.html

### 21. B&B Domus Traiani
- **id:** `1d7ad8ce-be72-4dff-b7bd-6edb3a599119`
- **source:** onboarding
- **slug:** `b-b-domus-traiani-benevento`
- **città:** Benevento
- **indirizzo:** Via Cupa Santa Lucia, 7, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-traiani-benevento
- **sito:** http://www.domustraiani.it/
- **Google Maps:** https://maps.google.com/?cid=1009946179596659222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-traiani-benevento.it.html

### 22. B&B La Ferrovia
- **id:** `99149d8e-7ef7-4ff2-8a87-c74a18d3e7ba`
- **source:** onboarding
- **slug:** `b-b-la-ferrovia-benevento`
- **città:** Benevento
- **indirizzo:** Viale Principe di Napoli, 179, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-ferrovia-benevento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9584200863996668427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-ferrovia-benevento.it.html

### 23. B&B Piazza Roma Rooms
- **id:** `a901127c-1f75-40d3-8e88-246323995646`
- **source:** onboarding
- **slug:** `b-b-piazza-roma-rooms-benevento`
- **città:** Benevento
- **indirizzo:** Via Orbilio Pupillo, 12, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piazza-roma-rooms-benevento
- **sito:** http://www.piazzaromarooms.it/it/
- **Google Maps:** https://maps.google.com/?cid=4309264708380380545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piazza-roma-rooms-benevento.it.html

### 24. B&B Santa Colomba
- **id:** `70d17771-5287-4d21-8db7-5f933be70a89`
- **source:** onboarding
- **slug:** `b-b-santa-colomba-benevento`
- **città:** Benevento
- **indirizzo:** Via Santa Colomba, 62, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santa-colomba-benevento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=614508119601067564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santa-colomba-benevento.it.html

### 25. B&B SMERALDO
- **id:** `650f1047-dd85-4387-9790-dfc4942e608e`
- **source:** onboarding
- **slug:** `b-b-smeraldo-benevento`
- **città:** Benevento
- **indirizzo:** Contrada Montecalvo, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-smeraldo-benevento
- **sito:** https://www.facebook.com/SmeraldoBedAndBreakfast/?ref=br_rs
- **Google Maps:** https://maps.google.com/?cid=6987223712969414105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-smeraldo-benevento.it.html

### 26. Bed & breakfast "La Villetta"
- **id:** `e6c4d097-18a1-4859-aa86-08213e4ca7fd`
- **source:** onboarding
- **slug:** `bed-breakfast-la-villetta-benevento`
- **città:** Benevento
- **indirizzo:** Via Antonio Segni, 16, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-villetta-benevento
- **sito:** http://www.beblavilletta.it/
- **Google Maps:** https://maps.google.com/?cid=7940357839472290018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-villetta-benevento.it.html

### 27. Bed Breakfast Binario38
- **id:** `ae6b8c3a-2451-49f1-bf44-ab14f28125fa`
- **source:** onboarding
- **slug:** `bed-breakfast-binario38-benevento`
- **città:** Benevento
- **indirizzo:** Via XXV Luglio, 38, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-binario38-benevento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4397563603472034455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-binario38-benevento.it.html

### 28. Casa Zelia
- **id:** `740b805c-bb30-4e39-9ca1-b50632c0339c`
- **source:** onboarding
- **slug:** `casa-zelia-benevento`
- **città:** Benevento
- **indirizzo:** Via Giovanni della Casa, 20, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-zelia-benevento
- **sito:** http://casa-zelia.com.es/
- **Google Maps:** https://maps.google.com/?cid=12148813816220952604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-zelia-benevento.it.html

### 29. Dimora del Duomo
- **id:** `0300dd89-e002-49d8-bbf0-8bbaf8a0a19a`
- **source:** onboarding
- **slug:** `dimora-del-duomo-benevento`
- **città:** Benevento
- **indirizzo:** Via Carlo Torre, 2, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-del-duomo-benevento
- **sito:** https://directreservation.eu/bb-dimora-del-duomo-benevento
- **Google Maps:** https://maps.google.com/?cid=17954512727813808591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-del-duomo-benevento.it.html

### 30. Gaya resort
- **id:** `87abdd45-5b13-424e-8fc8-4fcedae2508b`
- **source:** onboarding
- **slug:** `gaya-resort-benevento`
- **città:** Benevento
- **indirizzo:** Via Ennio Goduti, 10, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gaya-resort-benevento
- **sito:** https://www.allogi-campania.it/gaya-resort/
- **Google Maps:** https://maps.google.com/?cid=18089987304036975870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gaya-resort-benevento.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
