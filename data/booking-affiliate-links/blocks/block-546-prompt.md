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

## Batch 546 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Italiana Hotels Milano Rho Fiera
- **id:** `95b27482-1497-437d-a48e-3f8ef169907e`
- **source:** onboarding
- **slug:** `italiana-hotels-milano-rho-fiera-rho`
- **città:** Rho
- **indirizzo:** Via Alessandro Volta, 54, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/italiana-hotels-milano-rho-fiera-rho
- **sito:** http://www.himilanrhofair.it/
- **Google Maps:** https://maps.google.com/?cid=1105088178680908252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/italiana-hotels-milano-rho-fiera-rho.it.html

### 2. OnlyRoomsRho
- **id:** `7618a6be-bbf8-4505-8b09-3ed76ca268cd`
- **source:** onboarding
- **slug:** `onlyroomsrho-rho`
- **città:** Rho
- **indirizzo:** Via Bruno Buozzi, 31, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/onlyroomsrho-rho
- **sito:** http://www.onlyroomsrho.it/
- **Google Maps:** https://maps.google.com/?cid=1332847410739557177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/onlyroomsrho-rho.it.html

### 3. Placido's B&B
- **id:** `c0378a61-d8fc-4330-b163-7661966deecc`
- **source:** onboarding
- **slug:** `placido-s-b-b-rho`
- **città:** Rho
- **indirizzo:** Via Confalonieri, 18, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/placido-s-b-b-rho
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11673971409168465620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/placido-s-b-b-rho.it.html

### 4. Villa Rosina
- **id:** `3728ddc7-da8b-4d15-a889-e39dfceb5539`
- **source:** onboarding
- **slug:** `villa-rosina-rho`
- **città:** Rho
- **indirizzo:** Via S. Pietro, 36, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rosina-rho
- **sito:** https://www.villarosinafiera.it/
- **Google Maps:** https://maps.google.com/?cid=15278002357613677464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rosina-rho.it.html

### 5. Hotel Federica
- **id:** `7f6dbe2c-412e-4863-bd56-b4016fe6a02f`
- **source:** onboarding
- **slug:** `hotel-federica-riace`
- **città:** Riace
- **indirizzo:** Via Nazionale, 89040 Riace RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-federica-riace
- **sito:** https://www.hotelfederica.it/
- **Google Maps:** https://maps.google.com/?cid=2569631071920790598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-federica-riace.it.html

### 6. Agriturismo del Ponte
- **id:** `04279106-39ca-4310-90a3-9484e13333d2`
- **source:** onboarding
- **slug:** `agriturismo-del-ponte-rialto`
- **città:** Rialto
- **indirizzo:** Via Ferriere, 3, 17020 Rialto SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-del-ponte-rialto
- **sito:** http://www.agriturismodelponte.it/
- **Google Maps:** https://maps.google.com/?cid=12435928996905579864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-del-ponte-rialto.it.html

### 7. Agriturismo Tenute Piazza
- **id:** `843ace15-dba7-4c9f-abc0-a86c3245a0c1`
- **source:** onboarding
- **slug:** `agriturismo-tenute-piazza-ribera`
- **città:** Ribera
- **indirizzo:** c.da Musiti, 92016 Ribera AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenute-piazza-ribera
- **sito:** https://www.tenutepiazza.com/
- **Google Maps:** https://maps.google.com/?cid=1724485877151961547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenute-piazza-ribera.it.html

### 8. Casa Marconi Affittacamere Ribera
- **id:** `a043936f-d63b-4a4d-b7c1-4a3c46063ae8`
- **source:** onboarding
- **slug:** `casa-marconi-affittacamere-ribera-ribera`
- **città:** Ribera
- **indirizzo:** Via Guglielmo Marconi, 152, 92016 Ribera AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-marconi-affittacamere-ribera-ribera
- **sito:** https://recommendedbyeli.com/casa-marconi-ribera-italy
- **Google Maps:** https://maps.google.com/?cid=15370974450574034382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-marconi-affittacamere-ribera-ribera.it.html

### 9. Hotel Pizzeria Miravalle
- **id:** `7698de24-eeb7-43ba-8bf7-448e2d33b36a`
- **source:** onboarding
- **slug:** `hotel-pizzeria-miravalle-ribera`
- **città:** Ribera
- **indirizzo:** Via Circonvallazione, 2, 92016 Ribera AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pizzeria-miravalle-ribera
- **sito:** http://www.hotel-miravalle.it/
- **Google Maps:** https://maps.google.com/?cid=5277670840397813739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pizzeria-miravalle-ribera.it.html

### 10. Albergo Tenco by Bottega
- **id:** `bc935d78-6621-4a5f-8805-4e454f4aae87`
- **source:** onboarding
- **slug:** `albergo-tenco-by-bottega-ricaldone`
- **città:** Ricaldone
- **indirizzo:** 15010 Ricaldone AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-tenco-by-bottega-ricaldone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10109778444279997553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-tenco-by-bottega-ricaldone.it.html

### 11. Hotel Ardea
- **id:** `42e03df0-5d86-41a3-8483-46038d4d816f`
- **source:** onboarding
- **slug:** `hotel-ardea-ardea`
- **città:** Riccione
- **indirizzo:** Viale Monti, 77, 47838 Riccione RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ardea-ardea
- **sito:** http://www.hotelardea.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=269101649356658073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ardea-ardea.it.html

### 12. Hotel Carignano
- **id:** `e16a62a1-6324-453a-a6aa-e02dc9eeb8fd`
- **source:** onboarding
- **slug:** `hotel-carignano-carignano`
- **città:** Riccione
- **indirizzo:** Viale Guglielmo Oberdan, 9, 47838 Riccione RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carignano-carignano
- **sito:** https://www.hotelcarignanoriccione.com/
- **Google Maps:** https://maps.google.com/?cid=13590833655139949300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carignano-carignano.it.html

### 13. Hotel Giulietta
- **id:** `fd24e048-3384-4d95-832d-4d5eb0012f84`
- **source:** onboarding
- **slug:** `hotel-giulietta-agli`
- **città:** Riccione
- **indirizzo:** Viale A. Galli, 3, 47838 Riccione RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giulietta-agli
- **sito:** http://www.hotelgiulietta.com/
- **Google Maps:** https://maps.google.com/?cid=10519718757637465753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giulietta-agli.it.html

### 14. Hotel Palazzon Gradenigo
- **id:** `7016ba06-590d-4dde-8393-cbfc009b3f1c`
- **source:** onboarding
- **slug:** `hotel-palazzon-gradenigo-riese-pio-x`
- **città:** Riese Pio X
- **indirizzo:** Via Palazzon, 5, 31039 Riese Pio X TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzon-gradenigo-riese-pio-x
- **sito:** http://www.palazzongradenigo.it/
- **Google Maps:** https://maps.google.com/?cid=8861013638651897863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzon-gradenigo-riese-pio-x.it.html

### 15. B&B A CASA DI MAMMA
- **id:** `a38ae739-d5ea-4d3b-a072-1cc44d31e69f`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-mamma-rieti`
- **città:** Rieti
- **indirizzo:** Via Veneto, 6, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-mamma-rieti
- **sito:** http://a-mamas-house.com.es/
- **Google Maps:** https://maps.google.com/?cid=12064343401914060644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-mamma-rieti.it.html

### 16. B&B Il Casale dei Nonni
- **id:** `a27a59bf-3588-498b-a2af-3b25cb61a3df`
- **source:** onboarding
- **slug:** `b-b-il-casale-dei-nonni-rieti`
- **città:** Rieti
- **indirizzo:** Via Torretta, 30, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-casale-dei-nonni-rieti
- **sito:** https://www.ilcasaledeinonni.com/
- **Google Maps:** https://maps.google.com/?cid=18136316956422820162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-casale-dei-nonni-rieti.it.html

### 17. B&B Stella Polare
- **id:** `405d1957-7350-4547-a956-c0a5f4ee34a1`
- **source:** onboarding
- **slug:** `b-b-stella-polare-rieti`
- **città:** Rieti
- **indirizzo:** Via Angelo Maria Ricci, 107, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stella-polare-rieti
- **sito:** http://www.stellapolarerieti.com/
- **Google Maps:** https://maps.google.com/?cid=14964093625143788492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stella-polare-rieti.it.html

### 18. Clarissa Guest House
- **id:** `d43822da-81eb-4d9c-bef5-b245f13a088c`
- **source:** onboarding
- **slug:** `clarissa-guest-house-rieti`
- **città:** Rieti
- **indirizzo:** Via di Mezzo, 194, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/clarissa-guest-house-rieti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=981547231259822729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/clarissa-guest-house-rieti.it.html

### 19. Guest House La Palazzina a Rieti, zona Quattrostrade, vicino al Santuario della Foresta. Affitta camere confortevoli.
- **id:** `f224e612-bab8-415b-8e8b-af6f5a147e7f`
- **source:** onboarding
- **slug:** `guest-house-la-palazzina-a-rieti-zona-quattrostr-rieti`
- **città:** Rieti
- **indirizzo:** Via Angelo Maria Ricci, 107, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-la-palazzina-a-rieti-zona-quattrostr-rieti
- **sito:** http://www.lapalazzina.it/
- **Google Maps:** https://maps.google.com/?cid=13552304449831693019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-la-palazzina-a-rieti-zona-quattrostr-rieti.it.html

### 20. Hotel Arcangelo
- **id:** `244bf279-3776-40c1-9853-157c25ebf086`
- **source:** onboarding
- **slug:** `hotel-arcangelo-rieti`
- **città:** Rieti
- **indirizzo:** Via Vaiano Nuova, 52, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arcangelo-rieti
- **sito:** https://hotel-arcangelo.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=12467540417019857995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arcangelo-rieti.it.html

### 21. Hotel Blu
- **id:** `74ad1cad-7855-415d-8ace-3bc31be716ec`
- **source:** onboarding
- **slug:** `hotel-blu-rieti`
- **città:** Rieti
- **indirizzo:** Via Salaria per l'Aquila, 52, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-blu-rieti
- **sito:** https://www.hotelblurieti.com/
- **Google Maps:** https://maps.google.com/?cid=7308711772956809045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-blu-rieti.it.html

### 22. Hotel Europa
- **id:** `3363e5ec-6222-4aa3-abef-cd5717b09570`
- **source:** onboarding
- **slug:** `hotel-europa-rieti`
- **città:** Rieti
- **indirizzo:** Via S. Rufo, 49, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-rieti
- **sito:** http://www.hoteleuroparieti.it/
- **Google Maps:** https://maps.google.com/?cid=12997667742730073915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-rieti.it.html

### 23. Hotel Miramonti
- **id:** `8c176900-2e4e-4cd5-899f-33742831fc28`
- **source:** onboarding
- **slug:** `hotel-miramonti-rieti`
- **città:** Rieti
- **indirizzo:** Piazza Guglielmo Oberdan, 5, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-rieti
- **sito:** http://www.hotelmiramonti.rieti.it/
- **Google Maps:** https://maps.google.com/?cid=16996253841620752464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-rieti.it.html

### 24. Hotel Ristorante Valentino
- **id:** `1d4d38b4-b66f-4337-be5b-1ecfb050bb81`
- **source:** onboarding
- **slug:** `hotel-ristorante-valentino-rieti`
- **città:** Rieti
- **indirizzo:** Via Rieti, 9, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-valentino-rieti
- **sito:** https://www.hotelristorantevalentino.it/
- **Google Maps:** https://maps.google.com/?cid=8352650011971013734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-valentino-rieti.it.html

### 25. Hotel Serena
- **id:** `3d2622ae-6499-4760-a1df-6554bf3553b4`
- **source:** onboarding
- **slug:** `hotel-serena-rieti`
- **città:** Rieti
- **indirizzo:** Via dei Salici, 46/A, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-serena-rieti
- **sito:** https://hotelserenarieti.it/index.php/prenoto
- **Google Maps:** https://maps.google.com/?cid=8657588733853140273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-serena-rieti.it.html

### 26. Hotel Togo Palace
- **id:** `5c56cfd7-aa08-4af3-98e2-2cc440d27cf2`
- **source:** onboarding
- **slug:** `hotel-togo-palace-rieti`
- **città:** Rieti
- **indirizzo:** P.le Zamboni, 10, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-togo-palace-rieti
- **sito:** https://www.hoteltogopalace.com/
- **Google Maps:** https://maps.google.com/?cid=17727604780295592497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-togo-palace-rieti.it.html

### 27. Il Rifugio nel Bosco - Cammino di Francesco
- **id:** `275cfaa2-f789-4fbc-bcf5-f1578955b253`
- **source:** onboarding
- **slug:** `il-rifugio-nel-bosco-cammino-di-francesco-rieti`
- **città:** Rieti
- **indirizzo:** Via Acquamartina, 7, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-nel-bosco-cammino-di-francesco-rieti
- **sito:** https://www.ilrifugionelbosco.com/
- **Google Maps:** https://maps.google.com/?cid=17703263806064988219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-nel-bosco-cammino-di-francesco-rieti.it.html

### 28. L'Archetto Apartment Rieti
- **id:** `7e193b1f-2555-4b15-a706-880d868d5897`
- **source:** onboarding
- **slug:** `l-archetto-apartment-rieti-rieti`
- **città:** Rieti
- **indirizzo:** Via della Verdura, 51, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-archetto-apartment-rieti-rieti
- **sito:** https://www.larchettoapartment.it/
- **Google Maps:** https://maps.google.com/?cid=16399662305890926285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-archetto-apartment-rieti-rieti.it.html

### 29. Park Hotel Villa Potenziani
- **id:** `f9c7d014-1acb-4055-9689-a457ed1ed587`
- **source:** onboarding
- **slug:** `park-hotel-villa-potenziani-rieti`
- **città:** Rieti
- **indirizzo:** Via S. Mauro, 6, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-villa-potenziani-rieti
- **sito:** http://www.villapotenziani.com/
- **Google Maps:** https://maps.google.com/?cid=15741550949482767072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-villa-potenziani-rieti.it.html

### 30. Porta Conca Apartments
- **id:** `2b3271f1-fef8-4bf2-9a3a-f97cdb72e2b2`
- **source:** onboarding
- **slug:** `porta-conca-apartments-rieti`
- **città:** Rieti
- **indirizzo:** Via Bevilacqua, 20, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/porta-conca-apartments-rieti
- **sito:** http://www.portaconcaapartmentsrieti.it/
- **Google Maps:** https://maps.google.com/?cid=2026095041490582678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/porta-conca-apartments-rieti.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
