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

## Batch 518 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel City
- **id:** `dc440907-781a-4962-9bc3-4c53753f1e1a`
- **source:** onboarding
- **slug:** `hotel-city-piacenza`
- **città:** Piacenza
- **indirizzo:** Via Emilia Parmense, 54, 29100 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-city-piacenza
- **sito:** https://www.hotelcitypc.it/
- **Google Maps:** https://maps.google.com/?cid=11754328438918421028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-city-piacenza.it.html

### 2. Hotel Euro
- **id:** `72893a77-c663-425a-a76c-d82a27b3f2a7`
- **source:** onboarding
- **slug:** `hotel-euro-borghetto-lodigiano`
- **città:** Piacenza
- **indirizzo:** Via Cristoforo Colombo, 29F, 29100 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-euro-borghetto-lodigiano
- **sito:** http://www.hoteleuropiacenza.it/
- **Google Maps:** https://maps.google.com/?cid=3887567313309655312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-euro-borghetto-lodigiano.it.html

### 3. Hotel Stadio
- **id:** `cebfa175-bf97-4419-855f-4fd80fbe6e04`
- **source:** onboarding
- **slug:** `hotel-stadio-borghetto-lodigiano`
- **città:** Piacenza
- **indirizzo:** Str. Val Nure, 20, 29122 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stadio-borghetto-lodigiano
- **sito:** http://www.piacenzahotels.com/
- **Google Maps:** https://maps.google.com/?cid=7366036227011660393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stadio-borghetto-lodigiano.it.html

### 4. Idea Hotel Piacenza
- **id:** `f3f90612-40ab-4089-a6ea-27e50872c29f`
- **source:** onboarding
- **slug:** `idea-hotel-piacenza-borghetto-lodigiano`
- **città:** Piacenza
- **indirizzo:** Via Emilia Pavese, 114A, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/idea-hotel-piacenza-borghetto-lodigiano
- **sito:** https://piacenza.ideahotel.it/
- **Google Maps:** https://maps.google.com/?cid=831210913693107618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/idea-hotel-piacenza-borghetto-lodigiano.it.html

### 5. Il cortiletto
- **id:** `18f74ce0-dd98-4dd5-a179-8a3e1d7b01ed`
- **source:** onboarding
- **slug:** `il-cortiletto-borghetto-lodigiano`
- **città:** Piacenza
- **indirizzo:** Via Roma, 155, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortiletto-borghetto-lodigiano
- **sito:** http://ilcortilettopiacenza.com/
- **Google Maps:** https://maps.google.com/?cid=10695250765608239587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortiletto-borghetto-lodigiano.it.html

### 6. Mulino degli Orti S.n.c
- **id:** `c0ad721a-b6e2-435a-9be8-66d2b26ba9f7`
- **source:** onboarding
- **slug:** `mulino-degli-orti-s-n-c-acquanegra-cremonese`
- **città:** Piacenza
- **indirizzo:** Via Cristoforo Colombo, 120, 29122 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mulino-degli-orti-s-n-c-acquanegra-cremonese
- **sito:** http://dormireapiacenza.it/
- **Google Maps:** https://maps.google.com/?cid=12414865326105316134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mulino-degli-orti-s-n-c-acquanegra-cremonese.it.html

### 7. Residence Corso Europa
- **id:** `38bab437-f6e6-493a-bed7-a6a4cf94ead6`
- **source:** onboarding
- **slug:** `residence-corso-europa-borghetto-lodigiano`
- **città:** Piacenza
- **indirizzo:** Via Alessandro Vaciago, 12, 29122 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-corso-europa-borghetto-lodigiano
- **sito:** https://www.residencecorsoeuropa.it/
- **Google Maps:** https://maps.google.com/?cid=9425419170977013799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-corso-europa-borghetto-lodigiano.it.html

### 8. Salotto Corso Garibaldi
- **id:** `297a904a-2cb2-4a79-af43-27527be42acf`
- **source:** onboarding
- **slug:** `salotto-corso-garibaldi-piacenza`
- **città:** Piacenza
- **indirizzo:** Corso G.Garibaldi, 45, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salotto-corso-garibaldi-piacenza
- **sito:** https://www.salottocorsogaribaldi.it/
- **Google Maps:** https://maps.google.com/?cid=4663371447694891783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salotto-corso-garibaldi-piacenza.it.html

### 9. The Central Rock Inn
- **id:** `6373e8db-29b1-4801-ab39-7a292ca60417`
- **source:** onboarding
- **slug:** `the-central-rock-inn-piacenza`
- **città:** Piacenza
- **indirizzo:** Via Torricella, 1, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-central-rock-inn-piacenza
- **sito:** https://thecentralrockinn.com/
- **Google Maps:** https://maps.google.com/?cid=8091252017739503449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-central-rock-inn-piacenza.it.html

### 10. B&B Le Grazie
- **id:** `3329b74f-a10d-45ea-8421-6cc721be0520`
- **source:** onboarding
- **slug:** `b-b-le-grazie-piaggine`
- **città:** Piaggine
- **indirizzo:** Via Madonna delle Grazie, 69, 84065 Piaggine SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-grazie-piaggine
- **sito:** https://www.turismoruralelegrazie.it/
- **Google Maps:** https://maps.google.com/?cid=16616448682393843748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-grazie-piaggine.it.html

### 11. B&B Al Cortile del Bertolet
- **id:** `5df13f29-ef88-43e3-a0bc-2a0e6b59d891`
- **source:** onboarding
- **slug:** `b-b-al-cortile-del-bertolet-pian-camuno`
- **città:** Pian Camuno
- **indirizzo:** Via Torre, 69, 25050 Pian Camuno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-cortile-del-bertolet-pian-camuno
- **sito:** https://www.alcortiledelbertolet.com/
- **Google Maps:** https://maps.google.com/?cid=5316867078680078072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-cortile-del-bertolet-pian-camuno.it.html

### 12. La Celestina (Nuova Gestione)
- **id:** `5f3c3969-e907-436d-b2f9-8c9b89307a36`
- **source:** onboarding
- **slug:** `la-celestina-nuova-gestione-piana-crixia`
- **città:** Piana Crixia
- **indirizzo:** Località Gallareto, 16, 17010 Piana Crixia SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-celestina-nuova-gestione-piana-crixia
- **sito:** http://www.oconnellstreetpub.com/
- **Google Maps:** https://maps.google.com/?cid=11821888597798026503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-celestina-nuova-gestione-piana-crixia.it.html

### 13. Agriturismo Argomesi
- **id:** `dab42241-c664-4b59-b89a-76bd6974b71e`
- **source:** onboarding
- **slug:** `agriturismo-argomesi-piana-degli-albanesi`
- **città:** Piana degli Albanesi
- **indirizzo:** Contrada Dingoli, 90037 Piana degli Albanesi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-argomesi-piana-degli-albanesi
- **sito:** https://www.agriturismoargomesi.it/
- **Google Maps:** https://maps.google.com/?cid=10687321199262323658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-argomesi-piana-degli-albanesi.it.html

### 14. Agriturismo Sant'Agata
- **id:** `61b92a96-b92c-47c6-bdc5-c6203cd68dbe`
- **source:** onboarding
- **slug:** `agriturismo-sant-agata-piana-degli-albanesi`
- **città:** Piana degli Albanesi
- **indirizzo:** Contrada Sant'Agata, 90037 Piana degli Albanesi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sant-agata-piana-degli-albanesi
- **sito:** http://www.santagatagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=7093675123960023938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sant-agata-piana-degli-albanesi.it.html

### 15. GUEST HOUSE PIANA DEGLI ALBANESI
- **id:** `603747ee-0085-49d9-b71c-91fbbef574b0`
- **source:** onboarding
- **slug:** `guest-house-piana-degli-albanesi-piana-degli-albanesi`
- **città:** Piana degli Albanesi
- **indirizzo:** Via Umberto I, 37, 90037 Piana degli Albanesi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-piana-degli-albanesi-piana-degli-albanesi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3899974309934182104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-piana-degli-albanesi-piana-degli-albanesi.it.html

### 16. Albergo Ester
- **id:** `78637463-a3ac-48cb-8077-e95ed36edc39`
- **source:** onboarding
- **slug:** `albergo-ester-piandimeleto`
- **città:** Piandimeleto
- **indirizzo:** Corso Giovanni XXIII, 56, 61026 Piandimeleto PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ester-piandimeleto
- **sito:** http://www.albergoester.it/
- **Google Maps:** https://maps.google.com/?cid=15416747358143887781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ester-piandimeleto.it.html

### 17. Agriturismo Via Del Campo
- **id:** `3bcfb6d2-a74d-4e3b-927a-199911eff26c`
- **source:** onboarding
- **slug:** `agriturismo-via-del-campo-pianella`
- **città:** Pianella
- **indirizzo:** Contrada Le Monache, 9, 65019 Pianella PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-via-del-campo-pianella
- **sito:** https://agriturismo-via-del-campo.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=12883722720161350994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-via-del-campo-pianella.it.html

### 18. Treterre
- **id:** `557d7265-f1f3-4c68-a67f-1e15829c5c55`
- **source:** onboarding
- **slug:** `treterre-pianello-del-lario`
- **città:** Pianello del Lario
- **indirizzo:** Via Tre Terre, 911, 22010 Pianello del Lario CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/treterre-pianello-del-lario
- **sito:** http://www.treterre.it/
- **Google Maps:** https://maps.google.com/?cid=10618092988667037680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/treterre-pianello-del-lario.it.html

### 19. Casa dei Nonni - Bed & Breakfast
- **id:** `2750be3a-38ea-49f6-88a5-5ea48a4250fb`
- **source:** onboarding
- **slug:** `casa-dei-nonni-bed-breakfast-pianezza`
- **città:** Pianezza
- **indirizzo:** Via G. Puccini, 28, 10044 Pianezza TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-nonni-bed-breakfast-pianezza
- **sito:** http://www.bed-and-breakfast-casadeinonni.com/
- **Google Maps:** https://maps.google.com/?cid=16195407763497430717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-nonni-bed-breakfast-pianezza.it.html

### 20. Hotel Gallia - Centro Congressi
- **id:** `5c25fd6e-3874-4bee-86b4-de0d7f831fd0`
- **source:** onboarding
- **slug:** `hotel-gallia-centro-congressi-pianezza`
- **città:** Pianezza
- **indirizzo:** Via Torino, 29/A, 10044 Pianezza TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gallia-centro-congressi-pianezza
- **sito:** http://www.galliahotel.it/
- **Google Maps:** https://maps.google.com/?cid=5044324096930591755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gallia-centro-congressi-pianezza.it.html

### 21. B&B Romy House
- **id:** `7a7c9678-e1c5-4bda-b880-64711e2c6460`
- **source:** onboarding
- **slug:** `b-b-romy-house-pianopoli`
- **città:** Pianopoli
- **indirizzo:** Contrada Pantanelle, 3ª, 88040 Pianopoli CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-romy-house-pianopoli
- **sito:** http://www.bbromyhouse.it/
- **Google Maps:** https://maps.google.com/?cid=5140002778183083229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-romy-house-pianopoli.it.html

### 22. Agriturismo Il Cavicchio
- **id:** `79a93d20-ec4f-4749-9127-8341153cd163`
- **source:** onboarding
- **slug:** `agriturismo-il-cavicchio-bastiglia`
- **città:** Pianoro
- **indirizzo:** Via del Cavicchio, 14, 40067 Pianoro BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-cavicchio-bastiglia
- **sito:** http://www.ilcavicchio.it/
- **Google Maps:** https://maps.google.com/?cid=14054911459340338877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-cavicchio-bastiglia.it.html

### 23. Residence I Fiori
- **id:** `b3811159-b054-44a1-b642-777c47b69ca8`
- **source:** onboarding
- **slug:** `residence-i-fiori-piantedo`
- **città:** Piantedo
- **indirizzo:** Via S. Giovanni Bosco, 40, 23010 Piantedo SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-i-fiori-piantedo
- **sito:** http://residence-i-fiori.org.es/
- **Google Maps:** https://maps.google.com/?cid=17923574214365347714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-i-fiori-piantedo.it.html

### 24. Valtellina Mon Amour
- **id:** `d7252c6f-f606-40dd-a62d-1109738b9121`
- **source:** onboarding
- **slug:** `valtellina-mon-amour-piateda`
- **città:** Piateda
- **indirizzo:** Via Fiorenza, 70, 23020 Piateda SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valtellina-mon-amour-piateda
- **sito:** http://www.valtellinamonamour.it/
- **Google Maps:** https://maps.google.com/?cid=11928293253808382499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valtellina-mon-amour-piateda.it.html

### 25. Agriresort Leano
- **id:** `566e848c-4794-4d15-923e-20c0d7aa93b5`
- **source:** onboarding
- **slug:** `agriresort-leano-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** C.da Leano (KM3,SP16, SP16, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriresort-leano-piazza-armerina
- **sito:** https://www.tenuteleano.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=11090743173997187531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriresort-leano-piazza-armerina.it.html

### 26. Agriturismo Bannata
- **id:** `4d991eee-d8bc-42d8-810b-0d254407744c`
- **source:** onboarding
- **slug:** `agriturismo-bannata-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** C.da Bannata SS 117 bis, km 41, 94100 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bannata-piazza-armerina
- **sito:** http://www.bannata.com/
- **Google Maps:** https://maps.google.com/?cid=971716305762470182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bannata-piazza-armerina.it.html

### 27. Agriturismo Salemi
- **id:** `cc951377-5a93-4868-b6c2-45f77651b80f`
- **source:** onboarding
- **slug:** `agriturismo-salemi-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Contrada Leano, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-salemi-piazza-armerina
- **sito:** http://www.agrisalemi.it/
- **Google Maps:** https://maps.google.com/?cid=16869778575669348060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-salemi-piazza-armerina.it.html

### 28. Albergo Suite D'Autore
- **id:** `fd4ea0ce-ac55-4f13-8eeb-5418ff8ee808`
- **source:** onboarding
- **slug:** `albergo-suite-d-autore-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Piazza Cattedrale, 1, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-suite-d-autore-piazza-armerina
- **sito:** https://www.suitedautore.it/
- **Google Maps:** https://maps.google.com/?cid=12586670344229919826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-suite-d-autore-piazza-armerina.it.html

### 29. B&B Diana
- **id:** `ae429fef-e2ef-4d5f-81e3-85b9f7d32c4e`
- **source:** onboarding
- **slug:** `b-b-diana-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Viale Generale Ciancio, 88, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-diana-piazza-armerina
- **sito:** https://desalinas.com/b-and-b-diana
- **Google Maps:** https://maps.google.com/?cid=4581618151917823779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-diana-piazza-armerina.it.html

### 30. B&B La Casa sulla Collina d'Oro
- **id:** `1d5ae8a8-debe-4185-a791-0b2713f2d46d`
- **source:** onboarding
- **slug:** `b-b-la-casa-sulla-collina-d-oro-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Via Piersanti Mattarella, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-sulla-collina-d-oro-piazza-armerina
- **sito:** http://www.lacasasullacollinadoro.it/
- **Google Maps:** https://maps.google.com/?cid=12730992321485440875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-sulla-collina-d-oro-piazza-armerina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
