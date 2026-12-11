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

## Batch 326 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Finestre sul Borgo
- **id:** `4d1f575d-9e08-42b4-bf9a-e964efa67d24`
- **source:** onboarding
- **slug:** `finestre-sul-borgo-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Corso Vittorio Emanuele III, 20, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/finestre-sul-borgo-cassano-delle-murge
- **sito:** http://finestresulborgo.it/
- **Google Maps:** https://maps.google.com/?cid=1116502152483356517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/finestre-sul-borgo-cassano-delle-murge.it.html

### 2. Hotel Dell'Ulivo Di Cice Antonia
- **id:** `e8dcd4f7-57dc-4fc7-8bee-0d4a34191668`
- **source:** onboarding
- **slug:** `hotel-dell-ulivo-di-cice-antonia-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Convento, 270, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dell-ulivo-di-cice-antonia-cassano-delle-murge
- **sito:** http://www.reggiadigiano.it/
- **Google Maps:** https://maps.google.com/?cid=4023700458319909932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dell-ulivo-di-cice-antonia-cassano-delle-murge.it.html

### 3. Il Cantuccio
- **id:** `ae196ec8-0129-44ef-a990-c4cc4d5c4df2`
- **source:** onboarding
- **slug:** `il-cantuccio-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Cesare Cantu', 21, 70029 Santeramo in Colle BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cantuccio-cassano-delle-murge
- **sito:** http://www.ilcantuccio.eu/
- **Google Maps:** https://maps.google.com/?cid=3703816552051062296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cantuccio-cassano-delle-murge.it.html

### 4. Il Portico Hotel Resort B&B Luxury
- **id:** `9df70bea-49b7-4f2b-aec9-32cacac6e565`
- **source:** onboarding
- **slug:** `il-portico-hotel-resort-b-b-luxury-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Contrada Lagogemolo, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-portico-hotel-resort-b-b-luxury-cassano-delle-murge
- **sito:** https://alistraveltips.com/il-portico-luxury-b-and-b-italy
- **Google Maps:** https://maps.google.com/?cid=7712758523702034012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-portico-hotel-resort-b-b-luxury-cassano-delle-murge.it.html

### 5. La Rosa Blu 2
- **id:** `d3f42e9e-135b-4035-8b20-b1139f264ab6`
- **source:** onboarding
- **slug:** `la-rosa-blu-2-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Undici Febbraio, 8, 70029 Santeramo in Colle BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-blu-2-cassano-delle-murge
- **sito:** https://larosablu2.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=1046430468133614169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-blu-2-cassano-delle-murge.it.html

### 6. Le Dimore del Garibaldi
- **id:** `54796132-313b-4fab-aa48-862ec38fafd0`
- **source:** onboarding
- **slug:** `le-dimore-del-garibaldi-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Maggior Turitto, 59, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-dimore-del-garibaldi-cassano-delle-murge
- **sito:** http://www.dimoredelgaribaldi.it/
- **Google Maps:** https://maps.google.com/?cid=11136153544246721948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-dimore-del-garibaldi-cassano-delle-murge.it.html

### 7. Nel Vicoletto
- **id:** `bbcd934d-af6b-4b7a-b43b-e4c02141b6f2`
- **source:** onboarding
- **slug:** `nel-vicoletto-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Ugo Foscolo, 1, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nel-vicoletto-cassano-delle-murge
- **sito:** https://nelvicolettobb.it/
- **Google Maps:** https://maps.google.com/?cid=2667365756040625031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nel-vicoletto-cassano-delle-murge.it.html

### 8. Palazzo Novecento B&B
- **id:** `383f8e97-2b89-4b49-afc7-f00425757935`
- **source:** onboarding
- **slug:** `palazzo-novecento-b-b-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Piazza Giuseppe Garibaldi, 54, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-novecento-b-b-cassano-delle-murge
- **sito:** https://palazzo-novecento.com/
- **Google Maps:** https://maps.google.com/?cid=18195485882368227810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-novecento-b-b-cassano-delle-murge.it.html

### 9. Run House 07 Rooms & Apartments
- **id:** `baaa2292-0af1-4533-9340-af05ac0a36dc`
- **source:** onboarding
- **slug:** `run-house-07-rooms-apartments-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Marcantonio Fiore, 7, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/run-house-07-rooms-apartments-cassano-delle-murge
- **sito:** http://www.runhouse07.it/
- **Google Maps:** https://maps.google.com/?cid=13832302830497679333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/run-house-07-rooms-apartments-cassano-delle-murge.it.html

### 10. Tenuta Gentile Resort & Spa
- **id:** `83f596a7-fc83-4b8d-b7f9-267ff9abc771`
- **source:** onboarding
- **slug:** `tenuta-gentile-resort-spa-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via S. Antonio Abate, 2, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-gentile-resort-spa-cassano-delle-murge
- **sito:** https://tenutagentile.com/
- **Google Maps:** https://maps.google.com/?cid=59181784863977043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-gentile-resort-spa-cassano-delle-murge.it.html

### 11. Agriturismo Agrihouse Da Marisa
- **id:** `1468ce17-2954-41d6-a68f-c7be8b2b630a`
- **source:** onboarding
- **slug:** `agriturismo-agrihouse-da-marisa-cassano-irpino`
- **città:** Cassano Irpino
- **indirizzo:** SP164, 3, 83040 Cassano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-agrihouse-da-marisa-cassano-irpino
- **sito:** https://agrihousedamarisa.it/
- **Google Maps:** https://maps.google.com/?cid=15783917071588595549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-agrihouse-da-marisa-cassano-irpino.it.html

### 12. Sanbarto la casa del borgo
- **id:** `35b0c50b-7f23-4f15-afcd-22567c2a0222`
- **source:** onboarding
- **slug:** `sanbarto-la-casa-del-borgo-cassano-irpino`
- **città:** Cassano Irpino
- **indirizzo:** Contrada Acquoleila, 12, 83040 Cassano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sanbarto-la-casa-del-borgo-cassano-irpino
- **sito:** https://www.sanbarto.it/
- **Google Maps:** https://maps.google.com/?cid=5563023017838308955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sanbarto-la-casa-del-borgo-cassano-irpino.it.html

### 13. B&B A due passi dal mondo
- **id:** `fb1d569b-6b9e-4c8f-afef-b91c9e668b19`
- **source:** onboarding
- **slug:** `b-b-a-due-passi-dal-mondo-cassago-brianza`
- **città:** Cassano Magnago
- **indirizzo:** Via A. Canova, 27, 21012 Cassano Magnago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-due-passi-dal-mondo-cassago-brianza
- **sito:** http://www.aduepassidalmondo.it/
- **Google Maps:** https://maps.google.com/?cid=11142749423785328462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-due-passi-dal-mondo-cassago-brianza.it.html

### 14. Color House Malpensa B&B
- **id:** `df0858c4-4f0c-4b42-b208-b61481518bd1`
- **source:** onboarding
- **slug:** `color-house-malpensa-b-b-cassano-magnago`
- **città:** Cassano Magnago
- **indirizzo:** Via Ugo Foscolo, 38 B, 21012 Cassano Magnago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/color-house-malpensa-b-b-cassano-magnago
- **sito:** https://bbplanner.com/booking-engine-v3/?structureID=2018&bbpLanguage=it
- **Google Maps:** https://maps.google.com/?cid=11588731001810882133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/color-house-malpensa-b-b-cassano-magnago.it.html

### 15. Hotel Roma
- **id:** `ddbb7f94-eb86-4694-90f4-b5ad6f37ac3f`
- **source:** onboarding
- **slug:** `hotel-roma-cassano-magnago`
- **città:** Cassano Magnago
- **indirizzo:** Via IV Novembre, 37, 21012 Cassano Magnago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-cassano-magnago
- **sito:** http://www.hotelromacassano.com/
- **Google Maps:** https://maps.google.com/?cid=14494021060651560444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-cassano-magnago.it.html

### 16. Tommy Vitello B&B
- **id:** `56345807-4fdb-4fba-8a98-585e336bcaea`
- **source:** onboarding
- **slug:** `tommy-vitello-b-b-cassano-magnago`
- **città:** Cassano Magnago
- **indirizzo:** Via Mario Albino Bonicalza, 21012 Cassano Magnago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tommy-vitello-b-b-cassano-magnago
- **sito:** http://tommyvitellobb.com/
- **Google Maps:** https://maps.google.com/?cid=9514965714365999043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tommy-vitello-b-b-cassano-magnago.it.html

### 17. B&B La Collina dei ciliegi
- **id:** `53b0e475-783a-47a5-9f2a-625f455e11a2`
- **source:** onboarding
- **slug:** `b-b-la-collina-dei-ciliegi-cassano-spinola`
- **città:** Cassano Spinola
- **indirizzo:** Via Sardigliano, 20, 15063 Cassano Spinola AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-collina-dei-ciliegi-cassano-spinola
- **sito:** https://bb-la-collina-dei-ciliegi.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=13082328661008319710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-collina-dei-ciliegi-cassano-spinola.it.html

### 18. Agriturismo Porta Pantalica
- **id:** `92809449-ce75-4202-8f67-97745fc31514`
- **source:** onboarding
- **slug:** `agriturismo-porta-pantalica-cassaro`
- **città:** Cassaro
- **indirizzo:** c.da Mascà, 96010 Cassaro SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-porta-pantalica-cassaro
- **sito:** http://www.agriturismoportapantalica.eu/
- **Google Maps:** https://maps.google.com/?cid=3758914692083053813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-porta-pantalica-cassaro.it.html

### 19. Dimore Hyblon
- **id:** `8d4bdff4-e71b-4ace-bfa2-4b81ffdf6a5e`
- **source:** onboarding
- **slug:** `dimore-hyblon-cassaro`
- **città:** Cassaro
- **indirizzo:** Piazza Matrice, 2, 96010 Cassaro SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimore-hyblon-cassaro
- **sito:** https://dimorehyblonpantalica.com/
- **Google Maps:** https://maps.google.com/?cid=8623069355404588592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimore-hyblon-cassaro.it.html

### 20. Villa delle Stelle
- **id:** `526b93ff-211f-4908-8726-5bbc19767b9b`
- **source:** onboarding
- **slug:** `villa-delle-stelle-cassaro`
- **città:** Cassaro
- **indirizzo:** Strada Provinciale 45, 96010 Cassaro SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-delle-stelle-cassaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14984736989655883304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-delle-stelle-cassaro.it.html

### 21. AGRITURISMO CA' DI FRANCHI'
- **id:** `bdf30610-a066-4e1f-be3f-02a8ad4febd7`
- **source:** onboarding
- **slug:** `agriturismo-ca-di-franchi-cassiglio`
- **città:** Cassiglio
- **indirizzo:** Via Cima Prato di Mezzo, 24010 Cornalta BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-di-franchi-cassiglio
- **sito:** https://agriturismocadifranchi.it/default.asp
- **Google Maps:** https://maps.google.com/?cid=16452720373345193690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-di-franchi-cassiglio.it.html

### 22. AGRITURISMO LA FRUSLINA
- **id:** `966f9db5-7bad-4d8f-8620-774e65cfb1ed`
- **source:** onboarding
- **slug:** `agriturismo-la-fruslina-cassiglio`
- **città:** Cassiglio
- **indirizzo:** Frazione, 24016 Santa Croce BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fruslina-cassiglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11689923705831331850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fruslina-cassiglio.it.html

### 23. B&B Adelché
- **id:** `e718e023-770b-46d6-8687-8ecf24a192c4`
- **source:** onboarding
- **slug:** `b-b-adelche-cassiglio`
- **città:** Cassiglio
- **indirizzo:** Via Costa San Gallo, Località, 3, 24015 Costa San Gallo-Santuario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-adelche-cassiglio
- **sito:** http://www.adelche.it/
- **Google Maps:** https://maps.google.com/?cid=298149126375263767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-adelche-cassiglio.it.html

### 24. Locanda al Lago
- **id:** `592dd37d-6d73-42ac-b4ec-31a6a2b6a1f3`
- **source:** onboarding
- **slug:** `locanda-al-lago-cassiglio`
- **città:** Cassiglio
- **indirizzo:** Via del Ponte, 1, 24010 Cassiglio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-al-lago-cassiglio
- **sito:** https://locanda-al-lago.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=11155813327264376917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-al-lago-cassiglio.it.html

### 25. In Giardino B&B
- **id:** `9832f104-4bbc-4bea-b7b8-9c6ad9aa7578`
- **source:** onboarding
- **slug:** `in-giardino-b-b-cassina-de-pecchi`
- **città:** Cassina de' Pecchi
- **indirizzo:** Via Centauro, 3, 20051 Cassina De' Pecchi MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-giardino-b-b-cassina-de-pecchi
- **sito:** http://www.ingiardinobnb.it/
- **Google Maps:** https://maps.google.com/?cid=6823224112739368070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-giardino-b-b-cassina-de-pecchi.it.html

### 26. B&B Woodbnb
- **id:** `26d16293-e8c5-4c05-aede-aad6eaaad961`
- **source:** onboarding
- **slug:** `b-b-woodbnb-cassina-rizzardi`
- **città:** Cassina Rizzardi
- **indirizzo:** Via A. Vivaldi, 29, 22070 Cassina Rizzardi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-woodbnb-cassina-rizzardi
- **sito:** https://www.woodbnb.it/
- **Google Maps:** https://maps.google.com/?cid=16613878899556304581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-woodbnb-cassina-rizzardi.it.html

### 27. Drive Motel
- **id:** `264e1ee2-130f-407e-b18b-e58b3c6efbcf`
- **source:** onboarding
- **slug:** `drive-motel-cassina-rizzardi`
- **città:** Cassina Rizzardi
- **indirizzo:** Via Manzoni, 22070 Montano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/drive-motel-cassina-rizzardi
- **sito:** http://www.drivemotel.it/
- **Google Maps:** https://maps.google.com/?cid=9189844190879241992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/drive-motel-cassina-rizzardi.it.html

### 28. Maso Zambo - Mountain Lodge and Restaurant
- **id:** `eb1c21e3-b421-4f7e-953f-25dfdbb2f324`
- **source:** onboarding
- **slug:** `maso-zambo-mountain-lodge-and-restaurant-cassina-valsassina`
- **città:** Cassina Valsassina
- **indirizzo:** Via per, Via Mezzacca, 6, 23817 Cassina Valsassina LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maso-zambo-mountain-lodge-and-restaurant-cassina-valsassina
- **sito:** https://www.masozambo.it/
- **Google Maps:** https://maps.google.com/?cid=8205266938245911033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maso-zambo-mountain-lodge-and-restaurant-cassina-valsassina.it.html

### 29. B&B Asinistravolti
- **id:** `dd98f7c2-dc0d-4975-a5ad-2befb55a6060`
- **source:** onboarding
- **slug:** `b-b-asinistravolti-cassinasco`
- **città:** Cassinasco
- **indirizzo:** Regione Gibelli - Canelli - Cassinasco (AT), 14057 Canelli - Cassinasco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-asinistravolti-cassinasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15120491218702503103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-asinistravolti-cassinasco.it.html

### 30. Casa Calendula
- **id:** `8173f923-2a98-4fb1-b4ed-b1a8891cc39d`
- **source:** onboarding
- **slug:** `casa-calendula-cassinasco`
- **città:** Cassinasco
- **indirizzo:** Regione Fosselli, 18, 14050 Cassinasco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-calendula-cassinasco
- **sito:** https://www.casacalendula.it/
- **Google Maps:** https://maps.google.com/?cid=2623057867509317965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-calendula-cassinasco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
